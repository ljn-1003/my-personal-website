import React from 'react'

// 极简 Markdown 渲染器，覆盖本站文章所用语法：
// 标题(h1-h6)、引用、无序/有序列表(含嵌套)、加粗、行内代码、代码块、表格、分隔线、段落。
// 零第三方依赖，直接返回带主题配色的 React 元素。

const H1 = 'text-3xl md:text-4xl font-black text-[#ff6b9d] leading-tight mt-8 mb-6'
const H2 = 'text-xl md:text-2xl font-bold text-white leading-snug mt-10 mb-4'
const H3 = 'text-lg font-semibold text-[#ff9ec1] leading-snug mt-8 mb-3'
const H4 = 'text-base font-semibold text-[#ff9ec1] leading-snug mt-6 mb-2'
const P = 'text-[#9a9a9a] leading-relaxed my-3'
const STRONG = 'text-white font-semibold'
const CODE = 'bg-[#1a1a1a] text-[#ff9ec1] px-1.5 py-0.5 rounded-md border border-[#2a2a2a] text-[0.9em] font-mono'
const PRE = 'bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 my-5 overflow-x-auto text-sm leading-relaxed'
const PRE_CODE = 'text-[#d4d4d4] font-mono whitespace-pre'
const BLOCKQUOTE = 'border-l-2 border-[#ff6b9d]/50 pl-4 py-0.5 my-6 text-[#b3b3b3]'
const UL = 'my-4 pl-5 space-y-1.5 list-disc marker:text-[#ff6b9d]'
const OL = 'my-4 pl-5 space-y-1.5 list-decimal marker:text-[#ff6b9d]'
const LI = 'text-[#9a9a9a] leading-relaxed'
const HR = 'border-0 border-t border-[#2a2a2a] my-8'
const TABLE_WRAP = 'overflow-x-auto my-5'
const TABLE = 'w-full border-collapse text-sm'
const TH = 'text-left text-[#e0557f] font-semibold px-3 py-2 border-b border-[#2a2a2a] whitespace-nowrap'
const TD = 'text-[#9a9a9a] px-3 py-2 border-b border-[#232323] align-top leading-relaxed'

const HEADING_CLASS = { 1: H1, 2: H2, 3: H3 }

function headingClass(level) {
  return HEADING_CLASS[level] || H4
}

function isBlank(line) {
  return /^\s*$/.test(line)
}

function listMatch(line) {
  const m = line.match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/)
  if (!m) return null
  return { indent: m[1].length, ordered: /\d+\./.test(m[2]), content: m[3] }
}

function parseInline(text, key) {
  const out = []
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g
  let last = 0
  let i = 0
  let m
  while ((m = re.exec(text))) {
    if (m.index > last) {
      out.push(
        <React.Fragment key={`${key}-t${i++}`}>{text.slice(last, m.index)}</React.Fragment>
      )
    }
    const token = m[0]
    if (token[0] === '*') {
      out.push(
        <strong key={`${key}-b${i++}`} className={STRONG}>
          {token.slice(2, -2)}
        </strong>
      )
    } else {
      out.push(
        <code key={`${key}-c${i++}`} className={CODE}>
          {token.slice(1, -1)}
        </code>
      )
    }
    last = m.index + token.length
  }
  if (last < text.length) {
    out.push(<React.Fragment key={`${key}-t${i++}`}>{text.slice(last)}</React.Fragment>)
  }
  return out
}

function splitTableRow(line) {
  let t = line.trim()
  if (t.startsWith('|')) t = t.slice(1)
  if (t.endsWith('|')) t = t.slice(0, -1)
  return t.split('|').map((s) => s.trim())
}

function isTableSeparator(cells) {
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c.trim()))
}

function renderTable(rows, key) {
  const header = splitTableRow(rows[0])
  const bodyRows = rows.slice(1).filter((r) => !isTableSeparator(splitTableRow(r)))
  return (
    <div key={key} className={TABLE_WRAP}>
      <table className={TABLE}>
        <thead>
          <tr>
            {header.map((h, i) => (
              <th key={i} className={TH}>
                {parseInline(h, `${key}-th${i}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bodyRows.map((r, ri) => {
            const cells = splitTableRow(r)
            return (
              <tr key={ri}>
                {header.map((_, ci) => (
                  <td key={ci} className={TD}>
                    {parseInline(cells[ci] || '', `${key}-td${ri}-${ci}`)}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function parseBlocks(lines, key) {
  const blocks = []
  let i = 0
  let b = 0

  while (i < lines.length) {
    const line = lines[i]

    if (isBlank(line)) {
      i++
      continue
    }

    // 代码块
    if (/^\s*```/.test(line)) {
      const buf = []
      i++
      while (i < lines.length && !/^\s*```/.test(lines[i])) {
        buf.push(lines[i])
        i++
      }
      i++ // 跳过结束的 ```
      blocks.push(
        <pre key={`${key}-pre${b++}`} className={PRE}>
          <code className={PRE_CODE}>{buf.join('\n')}</code>
        </pre>
      )
      continue
    }

    // 标题
    const hm = line.match(/^(\s*)(#{1,6})\s+(.*)$/)
    if (hm) {
      const level = hm[2].length
      blocks.push(
        React.createElement(
          `h${level}`,
          { key: `${key}-h${b++}`, className: headingClass(level) },
          ...parseInline(hm[3].trim(), `${key}-h${b}`)
        )
      )
      i++
      continue
    }

    // 表格
    if (/^\s*\|.*\|/.test(line)) {
      const rows = []
      while (i < lines.length && /^\s*\|.*\|/.test(lines[i])) {
        rows.push(lines[i])
        i++
      }
      blocks.push(renderTable(rows, `${key}-tb${b++}`))
      continue
    }

    // 分隔线
    if (/^\s*([-*_])\s*(\1\s*){2,}$/.test(line)) {
      blocks.push(<hr key={`${key}-hr${b++}`} className={HR} />)
      i++
      continue
    }

    // 引用
    if (/^\s*>\s?/.test(line)) {
      const buf = []
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*>\s?/, ''))
        i++
      }
      blocks.push(
        <blockquote key={`${key}-q${b++}`} className={BLOCKQUOTE}>
          {parseBlocks(buf, `${key}-q${b}`)}
        </blockquote>
      )
      continue
    }

    // 列表
    if (listMatch(line)) {
      const res = parseList(lines, i, `${key}-l${b++}`)
      blocks.push(res.element)
      i = res.next
      continue
    }

    // 段落
    const buf = []
    while (
      i < lines.length &&
      !isBlank(lines[i]) &&
      !/^\s*```/.test(lines[i]) &&
      !/^\s*(#{1,6})\s+/.test(lines[i]) &&
      !/^\s*>\s?/.test(lines[i]) &&
      !/^\s*\|.*\|/.test(lines[i]) &&
      !/^\s*([-*_])\s*(\1\s*){2,}$/.test(lines[i]) &&
      !listMatch(lines[i])
    ) {
      buf.push(lines[i].trim())
      i++
    }
    if (buf.length > 0) {
      blocks.push(
        <p key={`${key}-p${b++}`} className={P}>
          {parseInline(buf.join(' '), `${key}-p${b}`)}
        </p>
      )
    }
  }

  return blocks
}

function parseList(lines, startIndex, key) {
  const first = listMatch(lines[startIndex])
  const baseIndent = first.indent
  const ordered = first.ordered
  const items = []
  let i = startIndex
  let idx = 0

  while (i < lines.length) {
    const m = listMatch(lines[i])
    if (!m || m.indent !== baseIndent) break

    const body = [m.content]
    i++

    while (i < lines.length) {
      const nl = lines[i]

      if (isBlank(nl)) {
        // 空行：若是「下一条目」前的分隔，消费空行后交给外层继续；否则列表结束
        let j = i
        while (j < lines.length && isBlank(lines[j])) j++
        const nm = j < lines.length ? listMatch(lines[j]) : null
        if (nm && nm.indent === baseIndent) {
          i = j
          break
        }
        break // 空行后不是同层条目 → 列表结束
      }

      const nm = listMatch(nl)
      if (nm) {
        if (nm.indent === baseIndent) break // 同层下一条目
        if (nm.indent > baseIndent) {
          // 嵌套列表：去掉缩进交给递归解析
          body.push(nl.replace(/^\s+/, ''))
          i++
          continue
        }
        break // 更浅缩进，异常情况
      }

      // 非列表行：更深缩进视为条目续行，否则列表结束
      const indent = (nl.match(/^(\s*)/) || [''])[0].length
      if (indent > baseIndent) {
        body.push(nl.trim())
        i++
        continue
      }
      break
    }

    const simple = body.length === 1
    items.push(
      <li key={`${key}-i${idx++}`} className={LI}>
        {simple ? parseInline(body[0], `${key}-i${idx}`) : parseBlocks(body, `${key}-i${idx}`)}
      </li>
    )
  }

  const Tag = ordered ? 'ol' : 'ul'
  return { element: <Tag key={key} className={ordered ? OL : UL}>{items}</Tag>, next: i }
}

export default function MarkdownRenderer({ content }) {
  const lines = (content || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n')
  return <div>{parseBlocks(lines, 'md')}</div>
}
