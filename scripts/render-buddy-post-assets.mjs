import fs from 'fs/promises'
import path from 'path'
import sharp from 'sharp'

const ROOT = process.cwd()

const coverArt = path.join(ROOT, 'post_buddy_cover.jpeg')
const proArt = path.join(ROOT, 'post_buddy_pro_art.jpeg')
const coverOut = path.join(ROOT, 'post_buddy_cover_info.png')
const proOut = path.join(ROOT, 'post_buddy_pro_card.png')

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function textBlock({
  x,
  y,
  lines,
  fontSize = 28,
  lineHeight = 1.4,
  fill = '#F5F7FA',
  fontWeight = 500,
  fontFamily = 'PingFang SC, Avenir Next, Helvetica, Arial, sans-serif',
  letterSpacing = 0,
}) {
  const safe = lines.map(escapeXml)
  const tspans = safe
    .map((line, index) => {
      const dy = index === 0 ? 0 : fontSize * lineHeight
      return `<tspan x="${x}" dy="${dy}">${line}</tspan>`
    })
    .join('')
  return `<text x="${x}" y="${y}" fill="${fill}" font-size="${fontSize}" font-weight="${fontWeight}" font-family="${fontFamily}" letter-spacing="${letterSpacing}">${tspans}</text>`
}

function panel({
  x,
  y,
  width,
  height,
  radius = 28,
  fill = 'rgba(10,18,28,0.62)',
  stroke = 'rgba(255,255,255,0.12)',
  blur = 16,
}) {
  return `
    <g>
      <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="1.5" />
      <rect x="${x + 1}" y="${y + 1}" width="${width - 2}" height="${height - 2}" rx="${Math.max(
        0,
        radius - 1,
      )}" fill="url(#panelGlow)" opacity="0.18" filter="url(#blur${blur})" />
    </g>
  `
}

function badge({ x, y, text, fill, textFill = '#081018', width }) {
  return `
    <g>
      <rect x="${x}" y="${y}" width="${width}" height="42" rx="21" fill="${fill}" />
      <text x="${x + width / 2}" y="${y + 28}" text-anchor="middle" fill="${textFill}" font-size="22" font-weight="700" font-family="PingFang SC, Avenir Next, Helvetica, Arial, sans-serif">${escapeXml(text)}</text>
    </g>
  `
}

async function buildCover() {
  const width = 1600
  const height = 900

  const background = await sharp(coverArt)
    .resize(width, height, { fit: 'cover', position: 'center' })
    .modulate({ brightness: 0.66, saturation: 1.02 })
    .composite([
      {
        input: Buffer.from(
          `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="leftShade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#071019" stop-opacity="0.92"/>
                <stop offset="55%" stop-color="#071019" stop-opacity="0.72"/>
                <stop offset="100%" stop-color="#071019" stop-opacity="0.24"/>
              </linearGradient>
              <linearGradient id="topGlow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#38D6C7" stop-opacity="0.16"/>
                <stop offset="60%" stop-color="#F5B34E" stop-opacity="0.08"/>
                <stop offset="100%" stop-color="#071019" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <rect width="${width}" height="${height}" fill="url(#leftShade)"/>
            <rect width="${width}" height="${height}" fill="url(#topGlow)"/>
          </svg>`,
        ),
      },
    ])
    .png()
    .toBuffer()

  const overlay = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="blur16"><feGaussianBlur stdDeviation="16" /></filter>
        <linearGradient id="panelGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38D6C7"/>
          <stop offset="100%" stop-color="#F5B34E"/>
        </linearGradient>
      </defs>

      ${badge({ x: 88, y: 72, width: 176, text: 'Buddy System', fill: '#38D6C7' })}
      ${textBlock({
        x: 90,
        y: 192,
        lines: ['给命令行助手加一个', '会陪你写代码的小伙伴'],
        fontSize: 64,
        lineHeight: 1.18,
        fontWeight: 800,
      })}
      ${textBlock({
        x: 92,
        y: 374,
        lines: [
          '不是第二个主助手，而是一层 companion 交互。',
          '主助手负责执行，Buddy 负责气泡反馈、陪伴感和轻互动。',
        ],
        fontSize: 28,
        lineHeight: 1.45,
        fill: '#D8E2EA',
      })}

      ${panel({ x: 88, y: 462, width: 648, height: 286 })}
      ${textBlock({
        x: 126,
        y: 522,
        lines: ['你会得到什么'],
        fontSize: 30,
        fontWeight: 800,
        fill: '#38D6C7',
      })}
      ${textBlock({
        x: 126,
        y: 574,
        lines: [
          '• 独立 Buddy：有名字、物种、稀有度、属性和气泡反馈',
          '• 终端 Companion：宽终端显示 sprite，窄终端缩成一行',
          '• 低侵入玩法：不抢主流程，只在关键节点出声',
          '• 可静音、可改名、可点名触发专属回应',
        ],
        fontSize: 24,
        lineHeight: 1.52,
        fill: '#EDF3F7',
      })}

      ${panel({ x: 980, y: 84, width: 520, height: 312 })}
      ${textBlock({
        x: 1020,
        y: 138,
        lines: ['基础使用'],
        fontSize: 30,
        fontWeight: 800,
        fill: '#F5B34E',
      })}
      ${textBlock({
        x: 1020,
        y: 194,
        lines: [
          '1. /buddy',
          '   孵化或 pet 你的 Buddy',
          '',
          '2. /buddy status',
          '   查看物种、稀有度、属性、静音状态',
          '',
          '3. /buddy rename Mochiloop',
          '   改成你自己的 companion 名字',
        ],
        fontSize: 25,
        lineHeight: 1.42,
        fontWeight: 650,
        fontFamily: 'Menlo, Monaco, SFMono-Regular, monospace',
        fill: '#F4F7FA',
      })}

      ${panel({ x: 980, y: 430, width: 520, height: 318 })}
      ${textBlock({
        x: 1020,
        y: 484,
        lines: ['一眼看懂'],
        fontSize: 30,
        fontWeight: 800,
        fill: '#38D6C7',
      })}
      ${textBlock({
        x: 1020,
        y: 536,
        lines: [
          '• 角色关系：用户 / 主助手 / Buddy',
          '• 玩法重点：召唤、陪伴、点名、静音',
          '• 配置重点：名字可改，骨架不可刷',
          '• 深度玩法：稀有度、属性结构、observer 触发',
        ],
        fontSize: 24,
        lineHeight: 1.56,
        fill: '#EDF3F7',
      })}

      ${textBlock({
        x: 90,
        y: 840,
        lines: ['封面版：是什么、怎么玩、怎么上手'],
        fontSize: 24,
        fontWeight: 700,
        fill: '#D7E1E9',
      })}
    </svg>
  `

  await sharp(background)
    .composite([{ input: Buffer.from(overlay) }])
    .png()
    .toFile(coverOut)
}

async function buildProCard() {
  const width = 1400
  const height = 1800

  const background = await sharp(proArt)
    .resize(width, height, { fit: 'cover', position: 'centre' })
    .modulate({ brightness: 0.52, saturation: 1.03 })
    .composite([
      {
        input: Buffer.from(
          `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#061018" stop-opacity="0.52"/>
                <stop offset="40%" stop-color="#061018" stop-opacity="0.78"/>
                <stop offset="100%" stop-color="#061018" stop-opacity="0.96"/>
              </linearGradient>
            </defs>
            <rect width="${width}" height="${height}" fill="url(#shade)"/>
          </svg>`,
        ),
      },
    ])
    .png()
    .toBuffer()

  const overlay = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="blur16"><feGaussianBlur stdDeviation="16" /></filter>
        <linearGradient id="panelGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38D6C7"/>
          <stop offset="100%" stop-color="#F5B34E"/>
        </linearGradient>
      </defs>

      ${badge({ x: 82, y: 72, width: 236, text: 'Advanced Guide', fill: '#F5B34E' })}
      ${textBlock({
        x: 84,
        y: 182,
        lines: ['Buddy 深度玩家攻略'],
        fontSize: 70,
        lineHeight: 1.18,
        fontWeight: 850,
      })}
      ${textBlock({
        x: 86,
        y: 248,
        lines: ['给资深玩家看的：掉率、属性结构、隐藏规则、养成建议'],
        fontSize: 28,
        lineHeight: 1.4,
        fill: '#D7E1E9',
      })}

      ${panel({ x: 70, y: 322, width: 610, height: 360 })}
      ${textBlock({ x: 112, y: 378, lines: ['掉率与池子'], fontSize: 32, fontWeight: 800, fill: '#38D6C7' })}
      ${textBlock({
        x: 112,
        y: 430,
        lines: [
          '稀有度：common 60% / uncommon 25% / rare 10%',
          'epic 4% / legendary 1%',
          'shiny：独立 1%',
          '物种：18 种均匀抽取',
          '眼睛：6 种均匀抽取',
          '帽子：common 强制 none；非 common 再从 8 顶里抽',
          '结论：none 总概率高达 65%，不是 bug',
        ],
        fontSize: 25,
        lineHeight: 1.5,
        fill: '#EDF3F7',
      })}

      ${panel({ x: 720, y: 322, width: 610, height: 360 })}
      ${textBlock({ x: 762, y: 378, lines: ['属性结构'], fontSize: 32, fontWeight: 800, fill: '#F5B34E' })}
      ${textBlock({
        x: 762,
        y: 430,
        lines: [
          '5 维属性：DEBUGGING / PATIENCE / CHAOS /',
          'WISDOM / SNARK',
          '每只固定是：1 项峰值 + 1 项短板 + 3 项中位',
          'legendary 必有一项 100',
          '高稀有也会带一个明显 dump stat',
          '所以“某项很高、某项很低”是正常设计',
        ],
        fontSize: 25,
        lineHeight: 1.5,
        fill: '#EDF3F7',
      })}

      ${panel({ x: 70, y: 722, width: 610, height: 412 })}
      ${textBlock({ x: 112, y: 778, lines: ['隐藏规则'], fontSize: 32, fontWeight: 800, fill: '#38D6C7' })}
      ${textBlock({
        x: 112,
        y: 830,
        lines: [
          'Buddy 分成 bones 和 soul 两层',
          'bones：稀有度 / 物种 / 眼睛 / 帽子 / shiny / 属性',
          'soul：名字 / personality / hatchedAt',
          'bones 由 userId + salt 派生，读取时会重新生成',
          '这意味着：删档重孵不会 reroll，改配置也不能伪造传奇',
          '能稳定个性化的主要是名字，不是骨架',
        ],
        fontSize: 25,
        lineHeight: 1.5,
        fill: '#EDF3F7',
      })}

      ${panel({ x: 720, y: 722, width: 610, height: 412 })}
      ${textBlock({ x: 762, y: 778, lines: ['玩法机制'], fontSize: 32, fontWeight: 800, fill: '#F5B34E' })}
      ${textBlock({
        x: 762,
        y: 830,
        lines: [
          '• /buddy：孵化或 pet，触发爱心动画',
          '• /buddy status：看全属性',
          '• /buddy rename <name>：改名',
          '• /buddy mute / unmute：控制 companion 层是否出现',
          '• 点名名字：observer 更容易回专属气泡',
          '• 成功/失败关键词：也会触发 ambient reaction',
        ],
        fontSize: 25,
        lineHeight: 1.5,
        fill: '#EDF3F7',
      })}

      ${panel({ x: 70, y: 1174, width: 1260, height: 442 })}
      ${textBlock({ x: 112, y: 1232, lines: ['资深玩家建议'], fontSize: 34, fontWeight: 850, fill: '#38D6C7' })}
      ${textBlock({
        x: 112,
        y: 1292,
        lines: [
          '1. 不要把它当可 farm 宠物。它更像账号签名 companion。',
          '2. 真正值得养的是关系感：改名、点名、长期保留，而不是删档重刷。',
          '3. 宽终端体验更完整；窄终端会退化成单行 companion。',
          '4. 想沉浸就常驻，想专注就 mute。静音不是降频，而是整层 companion 关闭。',
          '5. 目前属性更偏风味和展示，不是技能树。行为差异主要来自 observer 与 UI 表现。',
          '6. 顶级收藏目标是 legendary + shiny，但它不是刷本，是命。',
        ],
        fontSize: 27,
        lineHeight: 1.54,
        fill: '#F3F7FA',
      })}

      ${textBlock({
        x: 80,
        y: 1728,
        lines: ['资料卡版：给深度玩家的一张总览图'],
        fontSize: 24,
        fontWeight: 700,
        fill: '#D7E1E9',
      })}
    </svg>
  `

  await sharp(background)
    .composite([{ input: Buffer.from(overlay) }])
    .png()
    .toFile(proOut)
}

await fs.access(coverArt)
await fs.access(proArt)
await buildCover()
await buildProCard()
console.log(`wrote ${path.basename(coverOut)}`)
console.log(`wrote ${path.basename(proOut)}`)
