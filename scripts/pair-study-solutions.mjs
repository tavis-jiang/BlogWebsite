import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Reuse the published answer keys without editing their old URLs. Fail the build if
// the source lists diverge instead of accidentally putting an answer under the wrong question.
export function pairStudySolutions(root) {
  const read = file => readFileSync(join(root, file), 'utf8')
  const write = (file, html) => writeFileSync(join(root, file), html)
  const require = (ok, msg) => { if (!ok) throw new Error('Study solutions: ' + msg) }
  const one = (html, re, replace) => {
    require(re.global && [...html.matchAll(re)].length === 1, `expected a single match for ${re}`)
    return html.replace(re, replace)
  }
  const block = (html, tag) => {
    const lists = [...html.matchAll(new RegExp(`<${tag}>(.*?)</${tag}>`, 'gs'))]
    require(lists.length === 1, `expected one <${tag}> list`)
    return [...lists[0][1].matchAll(/<li>(.*?)<\/li>/gs)].map(m => m[1])
  }
  const box = answer => '\n<details class="exercise-solution"><summary>查看答案与解析</summary>' +
    `<div class="exercise-solution-body">${answer}</div></details>\n`
  const pairList = (html, answers, tag) => {
    let i = 0
    const paired = one(html, new RegExp(`(<${tag}>)(.*?)(</${tag}>)`, 'gs'),
      (_, before, items, after) => before + items.replace(/<li>(.*?)<\/li>/gs, (_, q) => {
        require(i < answers.length, 'question has no corresponding answer')
        return '<li>' + q + box(answers[i++]) + '</li>'
      }) + after)
    require(i === answers.length, `${i} questions vs ${answers.length} answers`)
    require(paired.replace(/\n<details class="exercise-solution">[\s\S]*?<\/details>\n/g, '') === html,
      'answer pairing changed the exercise list')
    return paired
  }
  const jump = (html, target, label) => one(html,
    /<div class="answer-jump" id="solutions"><a href="[^"]+-answers\.html">[^<]+<\/a><\/div>/g,
    () => `<div class="answer-jump" id="solutions"><a href="#${target}">${label}</a></div>`)
  const verify = (file, before, after, count) => {
    const ids = s => [...s.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]).sort().join('\n')
    require(ids(before) === ids(after), file + ' changed existing anchors')
    const details = [...after.matchAll(/<details\b[^>]*class="(?:exercise-solution|dsp-answer)"[^>]*>/g)]
    require(details.length === count && details.every(m => !/\sopen(?:[\s=>]|$)/.test(m[0])), file + ' fold count/state')
    write(file, after)
    return count
  }
  let total = 0
  for (const [key, sec, count] of [['dsp', 7, 5], ['dsp-first', 3, 3], ['hdl', 5, 3], ['microwave-practice', 9, 9]]) {
    const file = key + '.html'
    const before = read(file)
    const answers = block(read(key + '-answers.html'), 'ol')
    require(answers.length === count, file + ' changed answer count')
    const after = one(before, new RegExp(`(<h2 class="marker" id="sec-${sec}">[^<]+</h2>)(.*?</ol>)`, 'gs'),
      (_, heading, list) => heading + pairList(list, answers, 'ol')).replace('再到下一节对答案', '再展开每题下面的解析')

    const notes = {
      dsp: '以下 5 题为本站自编训练，不是课堂作业或原卷题面。',
      'dsp-first': '以下 3 题为本站自编训练，不是课堂作业或原卷题面。',
      'microwave-practice': '以下 9 题是本站跨章自编练习，从传输线到方向耦合器，不是第一章原题或课堂作业。',
    }
    const labelled = notes[key] ? one(after,
      new RegExp('(<h2 class="marker" id="sec-' + sec + '">[^<]+</h2>)', 'g'),
      heading => heading + '<p class="exercise-source">' + notes[key] + '</p>') : after
    total += verify(file, before, jump(labelled, 'sec-' + sec, '回到习题（解析就在每题下方）'), count)
  }
  {
    const file = 'microwave-first-full.html'
    const before = read(file)
    const answers = read('microwave-answers.html')
    const parts = new Map([...answers.matchAll(/<p><strong>(1\.\d+)<\/strong>.*?<\/p>/gs)].map(m => [m[1], m[0]]))
    const final = new Map(block(answers, 'ul').map(a => [a.match(/^<strong>([A-E])：<\/strong>/)?.[1], a]))
    require(parts.size === 9 && final.size === 5 && !final.has(undefined), file + ' changed answer keys')
    const after = before
      .replace(/(<h3 [^>]*>独立练习 (1\.\d+)\b.*?<\/h3>.*?)(?=<h[23]\b)/gs, (_, q, id) => {
        require(parts.has(id), file + ' missing paragraph ' + id); return q + box(parts.get(id))
      })
      .replace(/<p><strong>([A-E]) · .*?<\/p>/gs, (q, id) => {
        require(final.has(id), file + ' missing final ' + id); return q + box(final.get(id))
      })
    const sourced = after.replaceAll('1.9 用英文原题把这一章串起来', '1.9 用英文题意与变式把这一章串起来')
    const labelled = one(sourced, /<h2 class="marker" id="sec-73">[^<]+<\/h2>/g,
      heading => heading + '<p class="exercise-source">回查原题：Pozar《Microwave Engineering》第四版印刷第 17 页例 1.1、第 45 页题 1.2。本节按题意重述；读题卡、讲解图和变式不是教材原文。「旧卷读图」只提取条件，不是完整题面。</p>')
    const paired = one(labelled, /(<h3 [^>]*id="sec-89">.*?<\/h3>)(.*?<\/ol>)/gs,
      (_, heading, list) => heading + pairList(list, block(answers, 'ol'), 'ol'))
    total += verify(file, before, jump(paired, 'sec-88', '回到章末自测（解析就在每题下方）'), 19)
  }
  {
    const file = 'dsp-chapter/index.html'
    const before = read(file)
    const re = /<details id="a(\d{2})" class="dsp-answer">.*?<\/details>\n?/gs
    const answers = new Map([...before.matchAll(re)].map(m => [m[1], m[0]]))
    require(answers.size === 30, file + ' changed quiz answer keys')
    // Keep each solution directly after its question box so the quiz logic only
    // counts actual options and inputs. Existing answer and question IDs still work.
    let html = before.replace(re, '').replace(
      /(<a href="#a(\d{2})">看解析<\/a><a href="#test">题组目录<\/a>\s*<\/div>\s*<\/div>\s*)/g, (_, q, id) => {
        require(answers.has(id), file + ' missing answer ' + id)
        return q + answers.get(id)
      })
    let oldSection
    html = one(html, /<h2 id="solutions">逐题解析<\/h2>\n<p>.*?<\/p>\n/gs,
      m => { oldSection = m; return '' })
    html = one(html, /<h2 id="test">[^<]+<\/h2>\n/g, m => m + oldSection.replace(
      '<h2 id="solutions">逐题解析</h2>', '<p id="solutions"><strong>逐题解析就在每道题下方，默认折叠。</strong></p>'))

    const figures = [...before.matchAll(/<figure>\s*<img[^>]+src="assets\/82f703a609\.png"[^>]*>[\s\S]*?<\/figure>/g)]
    require(figures.length === 1, file + ' missing original quiz figure')
    const picture = '<details class="exercise-question-context"><summary>查看题图（A–D）</summary>' + figures[0][0] + '</details>\n'
    html = one(html, /(<div id="q01" class="dsp-question"[^>]*>\s*<p>[\s\S]*?<\/p>\n)/g,
      question => question + picture)
    const quiz = s => [...s.matchAll(/<div id="q(\d{2})" class="dsp-question"[\s\S]*?<a href="#a\1">看解析<\/a>/g)].map(m => m[0])
    require(quiz(before).length === 30 && JSON.stringify(quiz(before)) === JSON.stringify(quiz(html.replace(picture, ''))),
      file + ' changed a quiz question, option, or input')
    html = one(html, /<h2 id="test">[^<]+<\/h2>\n/g,
      heading => heading + '<p class="exercise-source">这 30 道是本讲义互动自测，不是 Canvas 原作业或期末原题。保留原题面与选项；第 1 题可在题内查看配图。</p>')
    total += verify(file, before, html.replace('完成后到逐题解析中按题号展开核对', '完成后在每道题下方展开解析核对'), 30)
  }
  console.log(`Paired ${total} exercises with existing in-place solutions.`)
  return total
}
