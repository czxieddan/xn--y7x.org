import { useEffect, useRef } from 'react'
import { initExperience } from './lib/experience.js'
import { glyphs, slips, danmaku, copies, blinds } from './lib/content.js'

function Split({ text }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span key={i}>{c}</span>
      ))}
    </>
  )
}

function Opening() {
  return (
    <div className="opening">
      <div className="opening__stage">
        <div className="opening__url">
          <span data-part="prefix">xn--</span>
          <span data-part="code">y7x</span>
          <span data-part="tld">.org</span>
        </div>
        <div className="opening__char" aria-hidden="true">
          猪
        </div>
      </div>
      <div className="opening__punch" aria-hidden="true" />
    </div>
  )
}

function ChapterBody() {
  const band = 100 / 7
  return (
    <section id="shen" className="chapter">
      <div className="vision">
        <img
          className="vision__img"
          src="/img/eye-macro.jpg"
          alt="一头家猪的眼睛极近特写，睫毛与眼周褶皱清晰可见"
        />
        <div className="vision__shade" aria-hidden="true" />
        <div className="vision__body">
          <p className="vision__line">猪的眼睛长在头两侧。</p>
          <p className="vision__line">视野超过三百度，</p>
          <p className="vision__line">代价是正前方一块盲区。</p>
        </div>
        <div className="vision__aside">
          <p>双眼重叠的范围很窄，世界的立体感比人薄。</p>
          <p>它看你的时候，头要微微偏一下。</p>
        </div>
      </div>

      <div className="blinds">
        <div className="blinds__rows">
          {blinds.map((line, i) => (
            <div className="blinds__row" key={i}>
              <div
                className="blinds__shutter"
                aria-hidden="true"
                style={{
                  backgroundSize: '100vw 100vh',
                  backgroundPosition: `0 ${-i * band}vh`,
                }}
              />
              <span className="blinds__line">{line}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="smell">
        <figure className="smell__figure">
          <img className="smell__img" src="/img/snout.jpg" alt="家猪鼻盘的极近特写，湿润的皮肤与两个鼻孔" />
          <figcaption className="smell__caption">鼻盘 — 全身上下唯一有汗腺的地方</figcaption>
        </figure>
        <div className="smell__body">
          <div className="smell__text">
            <p className="lede mask">
              <span data-reveal>
                夏天最热的时候，猪往泥里躺。泥在背上晒干，结成一壳，把太阳挡在外面。它没有别的散热办法——汗腺几乎只在鼻盘上，身上几乎没有。人出汗，它只能借泥。
              </span>
            </p>
            <p className="body-text mask">
              <span data-reveal>
                猪的基因组里有一千一百多个嗅觉受体基因。人只有四百个左右，狗八百个。它闻得到二十厘米土层下面的东西。
              </span>
            </p>
            <p className="body-text mask">
              <span data-reveal>
                法国人找松露，宁可牵一头母猪。松露里有一种分子，和公猪的信息素是同一个。母猪找的不是食物——它找的是同类。人把它挖出来，切片，摆进盘子。
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="mind">
        <p className="mind__title chars" data-chars>
          <Split text="这些事它都不会说：" />
        </p>
        <div className="mind__stage">
          <p className="mind__line">
            有人教猪把操纵杆推到指定位置。它学会了，成功率和狗差不多。也有人让它照镜子，脸上涂了标记的猪会去蹭自己的额头。
          </p>
          <p className="mind__line">
            实验样本很少，结论一直有争议。学界不急着承认，猪也不替自己辩护。它只是又低下头，继续拱那块土。
          </p>
          <p className="mind__line">
            一头母猪产仔后会哼一种有节奏的调子。仔猪在十几头母猪的叫声里，认得出自己母亲那一段。没人教过它们。
          </p>
          <p className="mind__line">
            它不会说自己的名字。这个名字是人替它起的。
          </p>
        </div>
      </div>
    </section>
  )
}

const maskStyle = (src) => ({
  WebkitMaskImage: `url(${src})`,
  maskImage: `url(${src})`,
})

const PER_LINE = 14

function balance(text) {
  const chars = [...text]
  if (chars.length <= PER_LINE) return [text]
  const lines = Math.ceil(chars.length / PER_LINE)
  const out = []
  let index = 0
  for (let i = 0; i < lines; i += 1) {
    const remainingLines = lines - i
    const take = Math.ceil((chars.length - index) / remainingLines)
    out.push(chars.slice(index, index + take).join(''))
    index += take
  }
  return out
}

function Glyph({ g }) {
  return (
    <article className={`glyph${g.accent ? ' glyph--accent' : ''}`}>
      <div className="glyph__figure" style={maskStyle(g.src)} />
      <div className="glyph__caption">
        <span className="glyph__era">{g.era}</span>
        <p className="glyph__note">
          {balance(g.note).map((line, i) => (
            <span key={i} className="glyph__inline" style={{ width: `${[...line].length}em` }}>
              {line}
            </span>
          ))}
        </p>
      </div>
    </article>
  )
}

function ChapterGlyph() {
  return (
    <section id="zi" className="chapter">
      <div className="horiz">
        <div className="horiz__line" aria-hidden="true" />
        <div className="horiz__track">
          {glyphs.map((g, i) => (
            <Glyph key={i} g={g} />
          ))}
        </div>
        <p className="horiz__foot">一个字被写了两千年，才变成你今天认出的样子。</p>
      </div>
    </section>
  )
}

function Slip({ s }) {
  if (s.plate) {
    return (
      <div className="slip slip--plate">
        <figure>
          <img src={s.plate} alt={s.cap} />
          <figcaption className="plate__cap">{s.cap}</figcaption>
        </figure>
      </div>
    )
  }
  return (
    <div className="slip">
      {s.t}
      {s.seal && <span className="seal">{s.seal}</span>}
    </div>
  )
}

function ChapterRitual() {
  return (
    <section id="su" className="chapter">
      <div className="ritual">
        <img className="ritual__bg" src="/img/bamboo-slips.jpg" alt="" aria-hidden="true" />
        <div className="ritual__veil" aria-hidden="true" />
        <div className="slips">
          {slips
            .slice()
            .reverse()
            .map((s, i) => (
              <Slip key={i} s={s} />
            ))}
        </div>
      </div>
    </section>
  )
}

function ChapterNet() {
  return (
    <section id="wang" className="chapter">
      <div className="copies">
        {copies.map((c, i) => (
          <span key={i} className="copy" style={{ fontWeight: c.weight, transform: `rotate(${(i % 7) - 3}deg)` }}>
            {c.char}
          </span>
        ))}
        <div className="copies__overlay">
          <p className="copies__line">
            它被截取、压缩、配上几个字，
            <br />
            然后替你说出你不好意思说的话。
          </p>
        </div>
      </div>

      <div className="danmaku">
        {danmaku.map((row, r) => (
          <div
            key={r}
            className="danmaku__row"
            style={{
              animation: `drift ${38 + r * 7}s linear infinite`,
              animationDirection: r % 2 ? 'reverse' : 'normal',
              opacity: 0.35 + (r % 3) * 0.12,
            }}
          >
            {[...row, ...row, ...row].map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>
        ))}
      </div>

      <div className="count">
        <canvas className="count__canvas" />
        <div className="count__text">
          <p className="count__figure">
            <span className="count__approx">约</span>1,500,000,000
          </p>
          <span className="count__unit">全世界每年被屠宰的猪</span>
        </div>
      </div>
    </section>
  )
}

function Exit() {
  return (
    <footer id="exit" className="chapter exit">
      <div className="exit__hai">亥</div>
      <div className="exit__line" aria-hidden="true" />
      <div className="exit__lights" aria-hidden="true" />
      <div className="exit__colophon">
        <div className="colophon__col">
          <h3>图片</h3>
          <p>玉猪龙 · 红山文化 · 大英博物馆<br />Wikimedia Commons，CC0</p>
          <p>陶猪 · 西汉<br />Wikimedia Commons，CC0</p>
          <p>竹简 · 战国至汉<br />Wikimedia Commons，CC0</p>
          <p>皮肤、眼睛、鼻盘<br />本作品生成图像，模型 GPT Image 2.6 Sunburst</p>
        </div>
        <div className="colophon__col">
          <h3>字体</h3>
          <p>Noto Serif SC / Noto Sans SC<br />SIL Open Font License 1.1</p>
          <p>Instrument Serif<br />SIL Open Font License 1.1</p>
          <div className="colophon__block">
            <h3>联系</h3>
            <p>y7x@aperip.com</p>
          </div>
        </div>
        <div className="colophon__col">
          <div className="colophon__block">
            <h3>版权</h3>
            <p>以上图片与字体版权归其各自权利人所有，本作品仅在相应许可范围内使用。</p>
            <p>
              站点源码与修订记录以 AHCL 1.2 公开
              <br />
              https://github.com/czxieddan/xn--y7x.org
            </p>
          </div>
          <div className="colophon__block">
            <h3>致谢</h3>
            <p>向所有被写进字里、画进画里、端上桌子的猪。</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const root = useRef(null)

  useEffect(() => {
    if (!root.current) return undefined
    return initExperience(root.current)
  }, [])

  return (
    <div ref={root}>
      <Opening />
      <main>
        <ChapterBody />
        <ChapterGlyph />
        <ChapterRitual />
        <ChapterNet />
      </main>
      <Exit />
      <div className="progress" aria-hidden="true">
        <div className="progress__fill" />
        <span className="progress__label">身</span>
      </div>
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
    </div>
  )
}
