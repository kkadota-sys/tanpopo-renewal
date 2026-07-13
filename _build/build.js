// Build-time generator only. Output is plain static HTML/CSS/JS with no runtime dependency.
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");

const NAV = [
  { href: "index.html", label: "トップページ" },
  { href: "about.html", label: "法人情報・理念" },
  { href: "guide.html", label: "施設概要" },
  { href: "udon.html", label: "うどん店情報" },
  { href: "urushi.html", label: "漆器ギャラリー" },
  { href: "gallery.html", label: "photoギャラリー" },
  { href: "disclosure.html", label: "情報公開" },
  { href: "access.html", label: "アクセス" },
];
const NAV_EXTRA = [
  { href: "contact.html", label: "お問い合わせ" },
  { href: "recruit.html", label: "採用情報" },
  { href: "privacy.html", label: "プライバシーポリシー" },
];

function navLinks(base, activeHref) {
  return NAV.map(
    (n) =>
      `<a href="${base}${n.href}"${n.href === activeHref ? ' aria-current="page"' : ""}>${n.label}</a>`
  ).join("\n      ");
}
function navExtraLinks(base, activeHref) {
  return NAV_EXTRA.map(
    (n) =>
      `<a class="nav-extra" href="${base}${n.href}"${n.href === activeHref ? ' aria-current="page"' : ""}>${n.label}</a>`
  ).join("\n      ");
}

function header(base, activeHref) {
  return `<header class="site-header">
  <div class="header-top">
    <a class="brand" href="${base}index.html">
      <img class="brand-mark" src="${base}img/image.GIF" alt="たんぽぽの会 シンボルマーク">
      <span class="brand-text">
        <p class="brand-name">社会福祉法人 たんぽぽの会</p>
        <p>地域に根差したアットホームな社会福祉施設</p>
      </span>
    </a>

    <div class="header-actions">
      <a class="icon-btn tel" href="tel:0878157770">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.5 21 3 13.5 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z"/></svg>
        <span>087-815-7770</span>
      </a>
      <a class="icon-btn mail" href="${base}contact.html" aria-label="お問い合わせ">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M3 6l9 7 9-7"/></svg>
        <span>お問い合わせ</span>
      </a>
      <button class="menu-toggle" aria-label="メニューを開く" aria-expanded="false" aria-controls="main-nav">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
    </div>
  </div>

  <div class="header-bottom">
    <nav class="main-nav" id="main-nav" aria-label="メインメニュー">
      ${navLinks(base, activeHref)}
      <span class="nav-divider" aria-hidden="true"></span>
      ${navExtraLinks(base, activeHref)}
    </nav>
  </div>
  <div class="nav-scrim"></div>
</header>`;
}

function footer(base) {
  return `<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <img class="brand-mark" src="${base}img/image.GIF" alt="" style="width:44px;height:44px;">
      <p style="color:#fff;font-family:var(--font-display);font-size:16px;margin-top:14px;">社会福祉法人 たんぽぽの会</p>
      <p>〒761-8081 香川県高松市成合町1491-1<br>TEL. 087-815-7770 / FAX. 087-815-7771<br>E-mail. tanpopo.1@eos.ocn.ne.jp</p>
    </div>
    <div class="footer-col">
      <h3>MENU</h3>
      <ul>
        <li><a href="${base}about.html">法人情報・理念</a></li>
        <li><a href="${base}guide.html">施設概要</a></li>
        <li><a href="${base}udon.html">うどん店情報</a></li>
        <li><a href="${base}urushi.html">漆器ギャラリー</a></li>
        <li><a href="${base}gallery.html">photoギャラリー</a></li>
        <li><a href="${base}disclosure.html">情報公開</a></li>
        <li><a href="${base}access.html">アクセス</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h3>SUPPORT</h3>
      <ul>
        <li><a href="${base}contact.html">お問い合わせ</a></li>
        <li><a href="${base}recruit.html">採用情報</a></li>
        <li><a href="${base}privacy.html">プライバシーポリシー</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">Copyright(C) 社会福祉法人 たんぽぽの会 All Rights Reserved.</div>
</footer>`;
}

function pageHero({ eyebrow, title, crumb, img, alt, base = "" }) {
  return `<div class="page-hero">
    <img src="${base}img/${img}" alt="${alt}">
    <div class="wrap">
      <ul class="breadcrumb">
        <li><a href="${base}index.html">トップページ</a></li>
        <li>${crumb}</li>
      </ul>
      <span class="eyebrow">${eyebrow}</span>
      <h1>${title}</h1>
    </div>
  </div>`;
}

function layout({ file, title, description, activeHref, bodyHtml, base = "" }) {
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | 社会福祉法人 たんぽぽの会</title>
<meta name="description" content="${description}">
<link rel="stylesheet" href="${base}css/style.css">
</head>
<body>
<a class="skip-link" href="#main">コンテンツへスキップ</a>

${header(base, activeHref)}

<main id="main">
${bodyHtml}
</main>

${footer(base)}

<script src="${base}js/main.js"></script>
</body>
</html>
`;
}

const pages = [];

/* ===================== トップページ ===================== */
pages.push({
  file: "index.html",
  title: "地域に根差したアットホームな社会福祉施設",
  description: "香川県高松市の社会福祉法人たんぽぽの会。生活介護・短期入所・共同生活援助を通じて、障がいのある方とそのご家族が地域で安心して暮らせるよう支援しています。",
  activeHref: "index.html",
  bodyHtml: `
  <div class="hero">
    <canvas class="seed-field" aria-hidden="true"></canvas>
    <div class="hero-slide is-active"><img src="img/52.jpg" alt="ワークプラザたんぽぽの建物正面外観と駐車場"></div>
    <div class="hero-slide"><img src="img/9.jpg" alt="「ワークプラザ たんぽぽ」の看板が掲げられたエントランス"></div>
    <div class="hero-slide"><img src="img/IMG_0312.jpg" alt="木の温もりを感じる多目的室でくつろぐ様子"></div>
    <div class="hero-slide"><img src="img/IMG_0314.jpg" alt="吹き抜けのホールとたんぽぽ柄の壁面装飾"></div>
    <div class="hero-slide"><img src="img/122.jpg" alt="共同生活援助「あっとほーむたんぽぽ」の建物外観"></div>
    <div class="hero-slide"><img src="img/IMG_0309.jpg" alt="屋上テラスでくつろぐ利用者と職員"></div>
    <div class="hero-slide"><img src="img/IMG_0301.jpg" alt="田園風景の中に立つたんぽぽの会の施設遠景"></div>
    <div class="hero-slide"><img src="img/6.jpg" alt="ワークプラザたんぽぽ正面玄関"></div>
    <div class="hero-slide"><img src="img/iriguti2.jpg" alt="うどん店の暖簾がかかった館内の通路"></div>

    <div class="hero-content">
      <div class="inner">
        <span class="eyebrow">Welcome</span>
        <h1 class="hero-title">地域に根差した<br>アットホームな社会福祉施設</h1>
        <p class="hero-lede">香川県高松市成合町で、生活介護・短期入所・共同生活援助を通じて、障がいのある方とご家族が安心して普通の暮らしを続けられるよう支援しています。</p>
      </div>
    </div>
    <div class="hero-dots" role="tablist" aria-label="スライド選択"></div>
  </div>

  <section class="philosophy">
    <div class="wrap">
      <div class="philosophy-body">
        <span class="eyebrow">Philosophy</span>
        <p class="philosophy-quote">障がいのある人とその家族が、<br><em>地域の中で安心して</em>普通の暮らしができるように支援する。</p>
        <p>社会福祉法人たんぽぽの会は、平成21年の開設以来、知的障がいのある方の生活介護・短期入所・共同生活援助を通じて、高松市成合町の地域とともに歩んできました。</p>
        <p>利用者お一人おひとりの人権を尊重し、当たり前の生活を続けていただけるよう、専門性の向上と安全・安心な運営、そして地域との共生を大切にしています。</p>
        <a class="btn ghost" href="about.html">法人情報・理念を詳しく見る →</a>
      </div>
      <div class="symbol-card">
        <img src="img/image.GIF" alt="たんぽぽの会 シンボルマーク：青い三日月形の上にたんぽぽの花を模った黄土色の五つの種子が広がる意匠" loading="lazy">
        <h2 style="font-size:15px;">シンボルマークのコンセプト</h2>
        <p>ふんわりと風に舞うたんぽぽの種子を中心に、人と人とのつながりを大切に、のびのびと自由を表現。青色は大空に向かって羽ばたく未来と力強さを、黄土色はたんぽぽの花のように人々の情熱と温もりが大地に根付いた姿を表しています。</p>
      </div>
    </div>
  </section>

  <section class="services">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Services</span>
        <h2>施設・事業のご案内</h2>
        <p>ワークプラザ・たんぽぽを拠点に、生活介護から地域交流事業まで幅広く取り組んでいます。</p>
      </div>
      <div class="services-grid">
        <a class="service-card" href="guide.html">
          <img src="img/CIMG2213.JPG" alt="職員が利用者の身支度を支援する様子" loading="lazy">
          <span class="tag">生活介護</span>
          <div class="body">
            <h3>ワークプラザ・たんぽぽ</h3>
            <p>定員30名。日中の作業や機能訓練を通じて、自立した生活を支援します。</p>
          </div>
        </a>
        <a class="service-card" href="guide.html">
          <img src="img/IMG_0312.jpg" alt="木の温もりを感じる多目的室" loading="lazy">
          <span class="tag">短期入所</span>
          <div class="body">
            <h3>短期入所たんぽぽ</h3>
            <p>定員4名。ご家族の負担軽減のための短期利用にも対応しています。</p>
          </div>
        </a>
        <a class="service-card" href="guide.html">
          <img src="img/122.jpg" alt="共同生活援助「あっとほーむたんぽぽ」の建物外観" loading="lazy">
          <span class="tag">共同生活援助</span>
          <div class="body">
            <h3>あっとほーむたんぽぽ</h3>
            <p>定員7名。地域の中で、家庭的な雰囲気の共同生活を営みます。</p>
          </div>
        </a>
        <a class="service-card" href="udon.html">
          <img src="img/udon.jpg" alt="野菜がたっぷり入ったたんぽぽの会のうどん" loading="lazy">
          <span class="tag">地域交流</span>
          <div class="body">
            <h3>うどん店</h3>
            <p>利用者が調理・接客に携わる、地域の方に親しまれるうどん店です。</p>
          </div>
        </a>
        <a class="service-card" href="urushi.html">
          <img src="img/IMG_0187.JPEG" alt="ショーケースに並ぶかがわ漆器の作品" loading="lazy">
          <span class="tag">地域交流</span>
          <div class="body">
            <h3>漆器ギャラリー</h3>
            <p>かがわ漆器の魅力を伝える展示・販売を行っています。</p>
          </div>
        </a>
      </div>
    </div>
  </section>

  <section class="news-section">
    <div class="wrap">
      <div class="section-head" style="margin-bottom:0;">
        <span class="eyebrow">News</span>
        <h2>新着情報</h2>
        <p>たんぽぽの会からのお知らせをお届けします。</p>
      </div>
      <ul class="news-list">
        <li>
          <time datetime="2024-07-02">2024年07月02日</time>
          <a href="posts/news1.html">たんぽぽ通信を発行しました</a>
        </li>
        <li>
          <time datetime="2023-01-01">2023年01月01日</time>
          <a href="posts/news.html">ホームページをリニューアルしました</a>
        </li>
      </ul>
    </div>
  </section>

  <section class="recruit">
    <div class="wrap">
      <div class="recruit-banner">
        <div>
          <span class="eyebrow">Recruit</span>
          <h2>採用情報</h2>
          <p>2024年4月以降、正規職員・パートタイム職員の募集は行っておりません。今後の募集開始はこのページでお知らせします。</p>
        </div>
        <a class="btn" href="recruit.html">採用情報を見る →</a>
      </div>
    </div>
  </section>

  <section class="access-section">
    <div class="wrap">
      <div class="access-card">
        <span class="eyebrow">Access</span>
        <h2 style="margin-top:12px;">アクセス</h2>
        <dl>
          <dt>所在地</dt>
          <dd>〒761-8081　香川県高松市成合町1491-1</dd>
          <dt>電話 / FAX</dt>
          <dd>TEL. 087-815-7770　/　FAX. 087-815-7771</dd>
          <dt>お車でお越しの場合</dt>
          <dd>高松市役所から約15分。駐車場10台程度（うどん店開催日は20台程度）。</dd>
          <dt>公共交通機関でお越しの場合</dt>
          <dd>ことでん琴電太田駅から徒歩約30分。</dd>
        </dl>
        <p style="margin-top:22px;"><a class="btn ghost" href="access.html">地図を見る →</a></p>
      </div>
      <div class="access-map">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3295.903382435424!2d134.02088265119866!3d34.30200618044334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3553ea1ccce9a6cb%3A0x6de46d58396eae03!2z44CSNzYxLTgwODEg6aaZ5bed55yM6auY5p2-5biC5oiQ5ZCI55S677yR77yU77yZ77yR4oiS77yRIOODr-ODvOOCr-ODl-ODqeOCtuODu-OBn-OCk-OBveOBvQ!5e0!3m2!1sja!2sjp!4v1669711483616!5m2!1sja!2sjp"
          title="たんぽぽの会 周辺地図" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>
  </section>
`,
});

/* ===================== 法人情報・理念 ===================== */
pages.push({
  file: "about.html",
  title: "法人情報・理念",
  description: "社会福祉法人たんぽぽの会の理念、運営方針、法人概要をご紹介します。",
  activeHref: "about.html",
  bodyHtml: `
${pageHero({ eyebrow: "About", title: "法人情報・理念", crumb: "法人情報・理念", img: "52.jpg", alt: "ワークプラザたんぽぽの建物外観" })}

<section class="content-section">
  <div class="wrap">
    <div class="contact-info-grid">
      <div class="prose narrow">
        <h2>ごあいさつ</h2>
        <p>社会福祉法人たんぽぽの会では、平成13年4月より、知的障害者の生活介護事業であるワークプラザ・たんぽぽ、短期入所事業の短期入所たんぽぽ、共同生活援助事業のあっとほーむたんぽぽを運営しております。</p>
        <p>新型コロナウィルス感染症の対応により、日中活動の在り方を作業や外出行事中心であったものを健康体操や機能訓練、アクティブ体操、ヨガといった室内での身体づくりに変えていきました。</p>
        <p>これからも利用する皆さんが健康で元気に毎日過ごせるよう、日々の活動を充実させて参りたいと思います。そして、地域の方々とともにこれからの地域福祉の拠点となるよう、努力してまいりますので、どうぞこれからもよろしくお願いいたします。</p>
        <p style="text-align:right;">社会福祉法人 たんぽぽの会<br>理事長　濱田　和之</p>
      </div>
      <div>
        <img src="img/IMG_1.JPG" alt="理事長 濱田和之" loading="lazy" style="border-radius: var(--radius); box-shadow: var(--shadow-soft);">
      </div>
    </div>
  </div>
</section>

<section class="content-section alt">
  <div class="wrap">
    <div class="prose narrow" style="margin: 0 auto; text-align: center;">
      <span class="eyebrow" style="justify-content:center;">Philosophy</span>
      <h2 style="border:none; font-size: clamp(22px,3vw,28px);">障がいのある人とその家族が、<br>地域の中で安心して普通の暮らしができるように支援する。</h2>
    </div>
  </div>
</section>

<section class="content-section">
  <div class="wrap">
    <div class="prose narrow">
      <h2>運営方針</h2>
      <h3>利用者の権利擁護と自立支援</h3>
      <p>利用者の人権を尊重し、当たり前の生活ができるように支援します。</p>
      <h3>人材育成とサービスの品質向上</h3>
      <p>職員の専門性を高めるため、職場内外の研修に積極的に参加し、職員の資質の向上に努めることにより、常に質の高いサービスの提供を目指します。</p>
      <h3>安全・安心な事業所運営</h3>
      <p>提供するサービスのPDCAを行うとともに、整理整頓された清潔で明るい環境を保持することに努め、更に、危機管理のもと、安全・安心な事業所運営を行います。</p>
      <h3>地域との共生</h3>
      <p>地域に根ざした社会福祉法人となるよう、地域との交流を図りながら、地域福祉の充実に努めます。</p>
      <h3>法令遵守</h3>
      <p>関係する法令の内容を正しく理解し、遵守します。</p>
    </div>
  </div>
</section>

<section class="content-section alt">
  <div class="wrap">
    <div class="contact-info-grid">
      <div class="symbol-card" style="text-align:left;">
        <img src="img/image.GIF" alt="たんぽぽの会 シンボルマーク" style="margin:0 0 18px;">
        <h3>シンボルマークのコンセプト</h3>
        <p>ふんわりふわふわ、たんぽぽの花の種子を中心に、上に向かって皆で仲良く、手をつなぎ、人と人とのつながりを大切に、のびのびと自由を表し、種子を挟んで人々が元気よく上に向かって突き上げ、力強い未来と発展を意図し、下に向かって大地に根付いた大きな人の支えを表します。</p>
        <p>みんな仲良く手をつなぎ力強い未来の発展と、多くの人々が力強く支えていることを総合のイメージとしています。青色は大空に向かって、大きく羽ばたく未来と力強さを、花の色の黄土色は、たんぽぽの花の色と人々の情熱と温もりがしっかりと大地に根付いたものをイメージしています。</p>
        <p class="muted">製作者　高野　英博（大分市）</p>
      </div>
      <div class="prose">
        <h2 style="margin-top:0;">法人概要</h2>
        <table class="info-table">
          <tr><th>名称</th><td>社会福祉法人 たんぽぽの会</td></tr>
          <tr><th>法人種別</th><td>社会福祉法人</td></tr>
          <tr><th>所在地</th><td>香川県高松市成合町1491番地1</td></tr>
          <tr><th>法人が実施するサービス</th><td>生活介護 / 短期入所 / 共同生活援助</td></tr>
        </table>
        <h3>苦情対応窓口及び時間</h3>
        <p class="muted">苦情対応窓口　電話：087-815-7770（飯間）<br>苦情対応時間　平日：9時15分〜15時30分　※祝祭日・年末年始を除く</p>
      </div>
    </div>
  </div>
</section>
`,
});

/* ===================== 施設概要 ===================== */
pages.push({
  file: "guide.html",
  title: "施設概要",
  description: "ワークプラザ・たんぽぽの施設概要、定員、建物・設備、職員体制についてご案内します。",
  activeHref: "guide.html",
  bodyHtml: `
${pageHero({ eyebrow: "Facility", title: "施設概要", crumb: "施設概要", img: "CIMG2212.JPG", alt: "ワークプラザたんぽぽの施設内観" })}

<section class="content-section">
  <div class="wrap">
    <div class="contact-info-grid">
      <div>
        <dl class="dl-grid">
          <dt>創立年月日</dt><dd>平成21年8月3日　生活介護<br>平成25年4月1日　短期入所<br>令和元年6月1日　共同生活援助</dd>
          <dt>経営主体</dt><dd>社会福祉法人 たんぽぽの会</dd>
          <dt>所在地</dt><dd>〒761-8081　香川県高松市成合町1491-1<br>TEL：087-815-7770　FAX：087-815-7771</dd>
          <dt>定員</dt><dd>生活介護　30名<br>共同生活援助　7名<br>短期入所　4名</dd>
          <dt>建物</dt><dd><strong>ワークプラザ・たんぽぽ</strong><br>構造：鉄筋コンクリート造2階建（耐火建築物・耐震構造）<br>敷地面積：1,257.00㎡　延べ床面積：660.74㎡<br><br><strong>あっとほーむ たんぽぽ</strong><br>構造：木造一部アルミニウム合金造平屋建<br>敷地面積：3,122.00㎡　延べ床面積：277.54㎡</dd>
          <dt>主な設備</dt><dd>食堂 / 作業室 / 相談室 / 浴室 / 医務室 / 更衣室 / 談話室 / 和室 / 玄関ホール / 障がい者用トイレ / リビング・ダイニング / 事務室兼面談室 / キッチン / 居室 / 地域交流スペース / 休憩室</dd>
          <dt>電話</dt><dd>087-815-7770</dd>
          <dt>職員</dt><dd>管理者　1人 / 副管理者　1人 / 課長　2人 / 生活支援員　24人 / 世話人　3人<br><strong>合計　31人</strong></dd>
          <dt>協力医療機関</dt><dd>医療機関名：佐藤クリニック<br>協力内容：利用者の病状急変に際しての往診対応</dd>
        </dl>
      </div>
      <div style="display:grid; gap:14px;">
        <img src="img/IMG_1382.JPG" alt="研修に取り組む職員の様子" loading="lazy" style="border-radius: var(--radius);">
        <img src="img/image5.JPG" alt="施設の共用スペース" loading="lazy" style="border-radius: var(--radius);">
        <img src="img/image6.JPG" alt="施設内の様子" loading="lazy" style="border-radius: var(--radius);">
      </div>
    </div>
  </div>
</section>
`,
});

/* ===================== うどん店情報 ===================== */
pages.push({
  file: "udon.html",
  title: "うどん店情報",
  description: "たんぽぽの会が運営するうどん店の営業日カレンダー、メニュー、店内の様子をご紹介します。",
  activeHref: "udon.html",
  bodyHtml: `
${pageHero({ eyebrow: "Udon", title: "うどん店情報", crumb: "うどん店情報", img: "tenpura1.jpg", alt: "うどん店の天ぷらコーナー" })}

<section class="content-section">
  <div class="wrap">
    <div class="prose narrow">
      <h2 style="margin-top:0;">営業日カレンダー</h2>
      <p>利用者が調理・接客に携わる、地域の方に親しまれるうどん店です。営業日は月によって異なりますので、最新のカレンダーをご確認ください。</p>
      <ul class="doc-list">
        <li><a href="pdf/file25.pdf" target="_blank" rel="noopener">うどん店営業日カレンダー</a></li>
      </ul>
    </div>
  </div>
</section>

<section class="content-section alt">
  <div class="wrap">
    <div class="prose">
      <h2 style="margin-top:0;">通常メニューおよび価格表</h2>
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:20px;">
        <img src="img/image.jpg" alt="うどん店の通常メニュー表" loading="lazy" style="border-radius: var(--radius);">
        <img src="img/image2.jpg" alt="うどん店の価格表" loading="lazy" style="border-radius: var(--radius);">
      </div>
    </div>
  </div>
</section>

<section class="content-section">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">Gallery</span>
      <h2>うどん店 photoギャラリー</h2>
    </div>
    <div class="photo-grid">
      <figure><img src="img/tenpura1.jpg" alt="天ぷらコーナー" loading="lazy"></figure>
      <figure><img src="img/udon4.JPEG" alt="うどん店の様子" loading="lazy"></figure>
      <figure><img src="img/udon2.JPEG" alt="うどん店の様子" loading="lazy"></figure>
      <figure><img src="img/tokubetumenyu2.jpg" alt="特別メニュー" loading="lazy"></figure>
      <figure><img src="img/iriguti1.jpg" alt="うどん店の入口" loading="lazy"></figure>
      <figure><img src="img/udon5.JPEG" alt="うどん店の様子" loading="lazy"></figure>
      <figure><img src="img/kare-2.jpg" alt="カレーうどん" loading="lazy"></figure>
    </div>
    <ul class="doc-list" style="max-width:360px; margin-top:24px;">
      <li><a href="pdf/file27.pdf" target="_blank" rel="noopener">うどん店 特別メニューのご案内</a></li>
    </ul>
  </div>
</section>
`,
});

/* ===================== 漆器ギャラリー ===================== */
pages.push({
  file: "urushi.html",
  title: "漆器ギャラリー",
  description: "かがわ漆器の魅力を伝える展示・販売のご案内です。",
  activeHref: "urushi.html",
  bodyHtml: `
${pageHero({ eyebrow: "Urushi", title: "漆器ギャラリー", crumb: "漆器ギャラリー", img: "IMG_0187.JPEG", alt: "ショーケースに並ぶかがわ漆器の作品" })}

<section class="content-section">
  <div class="wrap">
    <div class="contact-info-grid">
      <div class="prose narrow">
        <h2 style="margin-top:0;">かがわ漆器の販売について</h2>
        <p>たんぽぽの会では、地域の伝統工芸であるかがわ漆器の魅力を伝える展示・販売を行っています。詳しい商品内容や販売について知りたい方は、以下のご案内をご覧ください。</p>
        <ul class="doc-list">
          <li><a href="pdf/file3.pdf" target="_blank" rel="noopener">かがわ漆器の販売についてのご案内</a></li>
        </ul>
      </div>
      <div>
        <img src="img/IMG_0187.JPEG" alt="ショーケースに並ぶかがわ漆器の作品と作家のメッセージ" loading="lazy" style="border-radius: var(--radius); box-shadow: var(--shadow-soft);">
      </div>
    </div>
  </div>
</section>
`,
});

/* ===================== photoギャラリー ===================== */
function photoGroup(title, items) {
  const figs = items
    .map((it) => `<figure><img src="img/${it.src}" alt="${it.alt}" loading="lazy"><figcaption>${it.caption}</figcaption></figure>`)
    .join("\n      ");
  return `<div class="gallery-group">
    <h2>${title}</h2>
    <div class="photo-grid">
      ${figs}
    </div>
  </div>`;
}

pages.push({
  file: "gallery.html",
  title: "photoギャラリー",
  description: "たんぽぽの会の日々の活動や行事の様子をご紹介する写真ギャラリーです。",
  activeHref: "gallery.html",
  bodyHtml: `
${pageHero({ eyebrow: "Gallery", title: "photoギャラリー", crumb: "photoギャラリー", img: "image19.jpg", alt: "利用者と職員が共に活動する様子" })}

<section class="content-section">
  <div class="wrap">
    ${photoGroup("毎日の生活の様子", [
      { src: "image18.JPG", alt: "うどん店開店準備の様子", caption: "開店準備" },
      { src: "CIMG1448.JPG", alt: "うどん仕込み作業の様子", caption: "仕込み作業" },
      { src: "IMG_6851.JPG", alt: "片づけ作業の様子", caption: "片づけ作業" },
      { src: "IMG_5488.JPG", alt: "おでかけの様子", caption: "おでかけ" },
      { src: "image19.jpg", alt: "朝の散歩の様子", caption: "朝の散歩" },
      { src: "IMG_0302.jpg", alt: "清掃の様子", caption: "清掃" },
      { src: "taisou2.JPEG", alt: "機能訓練体操の様子", caption: "機能訓練体操" },
      { src: "boruto2.JPEG", alt: "ボルト作業の様子", caption: "ボルト作業" },
      { src: "CIMG1.JPG", alt: "手洗い支援の様子", caption: "手洗い支援" },
      { src: "21.JPG", alt: "うがい支援の様子", caption: "うがい支援" },
      { src: "IMG_0315.JPG", alt: "検温支援の様子", caption: "検温支援" },
      { src: "1.JPG", alt: "歯磨き支援の様子", caption: "歯磨き支援" },
      { src: "2.jpg", alt: "給食の様子", caption: "給食" },
      { src: "4.jpg", alt: "給食の様子", caption: "給食" },
      { src: "3.jpg", alt: "給食の様子", caption: "給食" },
    ])}
    ${photoGroup("各行事の様子", [
      { src: "a^to3.JPEG", alt: "アートリンクの様子（高松市事業）", caption: "アートリンク" },
      { src: "image4.JPEG", alt: "アートリンクの様子（高松市事業）", caption: "アートリンク" },
      { src: "a-to4.JPEG", alt: "アートリンクの様子（高松市事業）", caption: "アートリンク" },
      { src: "kurisumasukai2.JPEG", alt: "クリスマス会の様子", caption: "クリスマス会" },
      { src: "CIMG1901.JPG", alt: "クリスマス会の様子", caption: "クリスマス会" },
      { src: "IMG_0258.JPEG", alt: "クリスマス会の様子", caption: "クリスマス会" },
      { src: "IMG_9469.JPG", alt: "クリスマス会 ケーキとサンタの様子", caption: "クリスマス会" },
      { src: "CIMG1948.JPG", alt: "餅つき大会の様子", caption: "餅つき大会" },
      { src: "CIMG1950.JPG", alt: "餅つき大会の様子", caption: "餅つき大会" },
      { src: "CIMG1761.JPG", alt: "遠足の様子", caption: "遠足" },
      { src: "CIMG1285.JPG", alt: "食事会の様子", caption: "食事会" },
      { src: "CIMG1300.JPG", alt: "食事会の様子", caption: "食事会" },
      { src: "CIMG1090.JPG", alt: "お花見遠足の様子", caption: "お花見遠足" },
      { src: "CIMG8413.JPG", alt: "お花見遠足の様子", caption: "お花見遠足" },
      { src: "CIMG1248.JPG", alt: "プール学習の様子", caption: "プール学習" },
      { src: "CIMG1831.JPG", alt: "交通安全教室の様子", caption: "交通安全教室" },
      { src: "CIMG1364.JPG", alt: "防災学習の様子", caption: "防災学習" },
      { src: "CIMG1010.JPG", alt: "新年会の様子", caption: "新年会" },
      { src: "IMG_0032.JPG", alt: "初詣の様子", caption: "初詣" },
      { src: "CIMG8504.JPG", alt: "カフェタイムの様子", caption: "カフェタイム" },
      { src: "CIMG8558.JPG", alt: "お楽しみ学習の様子", caption: "お楽しみ学習" },
    ])}
  </div>
</section>
`,
});

/* ===================== 情報公開 ===================== */
function docGroup(title, desc, items) {
  const lis = items.map((it) => `<li><a href="pdf/${it.file}" target="_blank" rel="noopener">${it.label}</a></li>`).join("\n      ");
  return `<div class="doc-group">
    <h2>${title}</h2>
    ${desc ? `<p class="doc-group-desc">${desc}</p>` : ""}
    <ul class="doc-list">
      ${lis}
    </ul>
  </div>`;
}

pages.push({
  file: "disclosure.html",
  title: "情報公開",
  description: "社会福祉法人たんぽぽの会の定款、財務諸表、事業報告等の情報公開資料です。",
  activeHref: "disclosure.html",
  bodyHtml: `
${pageHero({ eyebrow: "Disclosure", title: "情報公開", crumb: "情報公開", img: "IMG_0314.jpg", alt: "吹き抜けホールの様子" })}

<section class="content-section">
  <div class="wrap">
    <p class="prose narrow" style="margin-bottom:40px;">以下の資料をご覧いただくには、Adobe社の<a href="https://get.adobe.com/jp/reader/?promoid=TTGWL47M" target="_blank" rel="noopener" style="color:var(--blue-deep);">Acrobat Reader</a>等が必要です。</p>

    ${docGroup("定款について", "当法人の定款です。", [{ file: "file58.pdf", label: "社会福祉法人たんぽぽの会 定款" }])}

    ${docGroup("役員と報酬について", "当法人の役員と報酬に関する資料です。", [{ file: "file59.pdf", label: "社会福祉法人たんぽぽの会 役員と報酬" }])}

    ${docGroup("現況報告について", null, [
      { file: "file51.pdf", label: "現況報告書（令和7年4月1日）" },
      { file: "file28.pdf", label: "現況報告書（令和6年4月1日）" },
      { file: "file15.pdf", label: "現況報告書（令和4年4月1日）" },
      { file: "tanpopo_genkyohoukoku_R2.pdf", label: "現況報告書（令和2年4月1日）" },
      { file: "tanpopo_genkyohoukoku_H29.pdf", label: "現況報告書（平成29年3月31日）" },
      { file: "tanpopo_genkyohoukoku_H28.pdf", label: "現況報告書（平成28年3月31日）" },
      { file: "tanpopo_genkyohoukoku_H27.pdf", label: "現況報告書（平成27年3月31日）" },
    ])}

    ${docGroup("決算状況報告について", null, [
      { file: "file53.pdf", label: "財務諸表（令和7年3月31日）" },
      { file: "file50.pdf", label: "監査報告書（令和7年5月12日）" },
      { file: "file60.pdf", label: "財務諸表（令和6年3月31日）" },
      { file: "file31.pdf", label: "監査報告書（令和6年5月15日）" },
      { file: "zaimu.pdf", label: "財務諸表（令和5年3月31日）" },
      { file: "file1.pdf", label: "監査報告書（令和5年5月15日）" },
      { file: "file16.pdf", label: "財務諸表（令和4年3月31日）" },
      { file: "file17.pdf", label: "監査報告書（令和4年5月19日）" },
      { file: "tanpopo_zaimusyohyo_R2.pdf", label: "財務諸表（令和2年3月31日）" },
      { file: "tanpopo_zaimusyohyo_H30.pdf", label: "財務諸表（平成30年3月31日）" },
      { file: "tanpopo_zaimusyohyo_H3.pdf", label: "財務諸表（平成29年3月31日）" },
      { file: "tanpopo_zaimusyohyo_H2.pdf", label: "財務諸表（平成28年3月31日）" },
      { file: "tanpopo_zaimusyohyo_H27.pdf", label: "財務諸表（平成27年3月31日）" },
      { file: "tanpopo_zaimusyohyo_H1.pdf", label: "財務諸表（平成26年3月31日）" },
    ])}

    ${docGroup("財産目録と事業報告について", null, [
      { file: "file56.pdf", label: "財産目録（令和6年度）" },
      { file: "file9.pdf", label: "事業報告（令和4年度）" },
      { file: "file10.pdf", label: "事業計画（令和5年度）" },
      { file: "file32.pdf", label: "事業報告（令和5年度）" },
      { file: "file33.pdf", label: "事業計画（令和6年度）" },
      { file: "file55.pdf", label: "事業報告（令和6年度）" },
      { file: "file54.pdf", label: "事業計画（令和7年度）" },
    ])}

    ${docGroup("JKA補助事業の報告について", null, [
      { file: "file21.pdf", label: "競輪補助事業完了のお知らせ" },
      { file: "file22.pdf", label: "JKA補助事業の概要" },
      { file: "file23.pdf", label: "初度調弁" },
    ])}

    ${docGroup("たんぽぽの会機関紙", null, [{ file: "tannpopotuusinn1.pdf", label: "たんぽぽ 15号" }])}
  </div>
</section>
`,
});

/* ===================== アクセス ===================== */
pages.push({
  file: "access.html",
  title: "アクセス",
  description: "社会福祉法人たんぽぽの会（香川県高松市成合町）へのアクセス方法をご案内します。",
  activeHref: "access.html",
  bodyHtml: `
${pageHero({ eyebrow: "Access", title: "アクセス", crumb: "アクセス", img: "iriguti2.jpg", alt: "たんぽぽの会 館内入口の様子" })}

<section class="content-section">
  <div class="wrap">
    <div class="contact-info-grid">
      <div class="access-card" style="padding:0; border:none; background:none;">
        <h2 class="prose" style="border:none; margin: 0 0 16px;">アクセス</h2>
        <dl class="dl-grid">
          <dt>所在地</dt><dd>〒761-8081　香川県高松市成合町1491-1</dd>
          <dt>電話 / FAX</dt><dd>TEL. 087-815-7770　/　FAX. 087-815-7771</dd>
          <dt>お車でお越しの場合</dt><dd>高松市役所から約15分。駐車場10台程度（うどん店開催日は20台程度駐車可能）。</dd>
          <dt>公共交通機関でお越しの場合</dt><dd>ことでん琴電太田駅から徒歩約30分。</dd>
        </dl>
      </div>
      <div class="access-map" style="aspect-ratio:1/1;">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3295.903382435424!2d134.02088265119866!3d34.30200618044334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3553ea1ccce9a6cb%3A0x6de46d58396eae03!2z44CSNzYxLTgwODEg6aaZ5bed55yM6auY5p2-5biC5oiQ5ZCI55S677yR77yU77yZ77yR4oiS77yRIOODr-ODvOOCr-ODl-ODqeOCtuODu-OBn-OCk-OBveOBvQ!5e0!3m2!1sja!2sjp!4v1669711483616!5m2!1sja!2sjp"
          title="たんぽぽの会 周辺地図" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>
  </div>
</section>
`,
});

/* ===================== お問い合わせ ===================== */
pages.push({
  file: "contact.html",
  title: "お問い合わせ",
  description: "社会福祉法人たんぽぽの会へのお問い合わせフォームです。",
  activeHref: "contact.html",
  bodyHtml: `
${pageHero({ eyebrow: "Contact", title: "お問い合わせ", crumb: "お問い合わせ", img: "9.jpg", alt: "ワークプラザたんぽぽのエントランス" })}

<section class="content-section">
  <div class="wrap">
    <div class="contact-info-grid">
      <div class="form-card">
        <p class="muted" style="margin-top:0;">お問い合わせは、下記フォームにて承っております。<span class="req">*</span>は必須項目です。</p>
        <form action="" method="POST">
          <div class="form-row">
            <label for="message">お問い合わせ内容<span class="req">*</span></label>
            <textarea id="message" name="message" required></textarea>
          </div>
          <div class="form-row">
            <label for="name-kanji">お名前（漢字）<span class="req">*</span></label>
            <input type="text" id="name-kanji" name="name-kanji" required>
          </div>
          <div class="form-row">
            <label for="kana">お名前（フリガナ）<span class="req">*</span></label>
            <input type="text" id="kana" name="kana" required>
          </div>
          <div class="form-row">
            <label for="email">E-Mail<span class="req">*</span></label>
            <input type="email" id="email" name="email" required>
          </div>
          <div class="form-row">
            <label for="tel">電話番号（半角）<span class="req">*</span></label>
            <input type="tel" id="tel" name="tel" required>
          </div>
          <div class="form-row">
            <label for="fax">FAX番号（半角）</label>
            <input type="text" id="fax" name="fax">
          </div>
          <button type="submit" class="form-submit">送信する</button>
        </form>
      </div>
      <div class="prose">
        <h2 style="margin-top:0;">お電話・メールでのお問い合わせ</h2>
        <table class="info-table">
          <tr><th>電話</th><td><a href="tel:0878157770" style="color:var(--blue-deep);">087-815-7770</a></td></tr>
          <tr><th>FAX</th><td>087-815-7771</td></tr>
          <tr><th>E-mail</th><td><a href="mailto:tanpopo.1@eos.ocn.ne.jp" style="color:var(--blue-deep);">tanpopo.1@eos.ocn.ne.jp</a></td></tr>
          <tr><th>所在地</th><td>〒761-8081　香川県高松市成合町1491-1</td></tr>
        </table>
        <p class="side-note">フォーム送信機能はサーバー側の設定後に有効になります。公開前に送信先メールアドレスの設定をご確認ください。</p>
      </div>
    </div>
  </div>
</section>
`,
});

/* ===================== 採用情報 ===================== */
pages.push({
  file: "recruit.html",
  title: "採用情報",
  description: "社会福祉法人たんぽぽの会の採用情報です。",
  activeHref: "recruit.html",
  bodyHtml: `
${pageHero({ eyebrow: "Recruit", title: "採用情報", crumb: "採用情報", img: "IMG_0309.jpg", alt: "屋上テラスでの活動風景" })}

<section class="content-section">
  <div class="wrap">
    <div class="prose narrow" style="margin: 0 auto;">
      <div class="status-banner">
        <span class="dot"></span>
        <p>2024年4月以降、正規職員・パートタイム職員の募集は行っておりません。募集を再開する際は、このページでお知らせいたします。</p>
      </div>
      <h2 style="margin-top:0;">過去の募集内容（参考）</h2>
      <dl class="dl-grid">
        <dt>募集職種</dt><dd>生活支援員（知的障害者支援）</dd>
        <dt>募集対象</dt><dd>60歳未満</dd>
        <dt>勤務地</dt><dd>高松市成合町1491-1 ／ 高松市田村町883-3</dd>
        <dt>給与</dt><dd>時給1,000円</dd>
        <dt>諸手当</dt><dd>処遇改善手当：30,000円〜80,000円／年<br>国家資格手当：5,000円／月<br>通勤手当：実費支給（上限11,000円／月）</dd>
        <dt>勤務時間</dt><dd>9:30〜15:30</dd>
        <dt>休日休暇</dt><dd>週休2日制、夏期休暇、年末年始休業</dd>
        <dt>福利厚生</dt><dd>各種社会保険完備</dd>
        <dt>応募方法</dt><dd>履歴書と職務経歴書をハローワークを通してご応募ください</dd>
      </dl>
      <h2>お問い合わせ・資料請求先</h2>
      <p>〒761-8081　香川県高松市成合町1491-1<br>TEL. 087-815-7770　FAX. 087-815-7771<br>E-mail. tanpopo.1@eos.ocn.ne.jp<br>担当者：飯間</p>
    </div>
  </div>
</section>
`,
});

/* ===================== プライバシーポリシー ===================== */
pages.push({
  file: "privacy.html",
  title: "プライバシーポリシー",
  description: "社会福祉法人たんぽぽの会のプライバシーポリシーです。",
  activeHref: "privacy.html",
  bodyHtml: `
${pageHero({ eyebrow: "Privacy", title: "プライバシーポリシー", crumb: "プライバシーポリシー", img: "122.jpg", alt: "あっとほーむたんぽぽの建物外観" })}

<section class="content-section">
  <div class="wrap">
    <div class="prose narrow" style="margin: 0 auto;">
      <p>ワークプラザたんぽぽ（以下当施設）では、個人情報に関する法令およびその他の規範を遵守し、お客様の大切な個人情報の保護に万全を尽くします。</p>

      <h2>個人情報の収集について</h2>
      <p>当施設では、次のような場合に必要な範囲で個人情報を収集することがあります。</p>
      <ul>
        <li>当施設へのお問い合わせ時</li>
        <li>当施設へのサービスお申し込み時</li>
      </ul>

      <h2>個人情報の利用目的について</h2>
      <p>当施設は、お客様から収集した個人情報を次の目的で利用いたします。</p>
      <ul>
        <li>お客様への連絡のため</li>
        <li>お客様からのお問い合せに対する回答のため</li>
        <li>お客様へのサービス提供のため</li>
      </ul>

      <h2>個人情報の第三者への提供について</h2>
      <p>当施設では、お客様より取得した個人情報を第三者に開示または提供することはありません。ただし、次の場合は除きます。</p>
      <ul>
        <li>ご本人の同意がある場合</li>
        <li>警察からの要請など、官公署からの要請の場合</li>
        <li>法律の適用を受ける場合</li>
      </ul>

      <h2>個人情報の開示、訂正等について</h2>
      <p>当施設は、お客様ご本人からの自己情報の開示、訂正、削除等のお求めがあった場合は、確実に応じます。</p>

      <h2>個人情報保護に関するお問い合わせ先</h2>
      <p>TEL. 087-815-7770　FAX. 087-815-7771<br>E-mail. tanpopo.1@eos.ocn.ne.jp<br>ワークプラザたんぽぽ　飯間</p>
    </div>
  </div>
</section>
`,
});

/* ===================== 新着情報 記事ページ ===================== */
function formatDateJa(iso) {
  const [y, m, d] = iso.split("-");
  return `${y}年${m}月${d}日`;
}

function newsArticle({ file, title, date, bodyHtml }) {
  return {
    file: `posts/${file}`,
    title,
    description: `${title} — 社会福祉法人たんぽぽの会からのお知らせ`,
    activeHref: "",
    base: "../",
    bodyHtml: `
<section class="content-section" style="padding-top:56px;">
  <div class="wrap">
    <ul class="breadcrumb" style="color: var(--ink-soft); margin-bottom:18px;">
      <li><a href="../index.html" style="color:var(--ink-soft);">トップページ</a></li>
      <li>新着情報</li>
    </ul>
    <div class="prose narrow">
      <p class="muted" style="margin-bottom:6px;"><time datetime="${date}">${formatDateJa(date)}</time></p>
      <h1 style="font-family: var(--font-display); font-size: 26px; margin: 0 0 28px;">${title}</h1>
      ${bodyHtml}
      <p style="margin-top:40px;"><a class="btn ghost" href="../index.html">トップページに戻る →</a></p>
    </div>
  </div>
</section>
`,
  };
}

pages.push(
  newsArticle({
    file: "news.html",
    title: "ホームページをリニューアルしました",
    date: "2023-01-01",
    bodyHtml: `<p>社会福祉法人たんぽぽの会の公式ホームページをリニューアルいたしました。</p><p>今後も施設の活動やお知らせを随時更新してまいります。どうぞよろしくお願いいたします。</p>`,
  })
);
pages.push(
  newsArticle({
    file: "news1.html",
    title: "たんぽぽ通信を発行しました",
    date: "2024-07-02",
    bodyHtml: `<p>たんぽぽの会の活動をお伝えする機関紙「たんぽぽ通信」を発行いたしました。以下よりご覧いただけます。</p><ul class="doc-list"><li><a href="../pdf/tannpopotuusinn1.pdf" target="_blank" rel="noopener">たんぽぽ 15号</a></li></ul>`,
  })
);

/* ===================== write files ===================== */
for (const p of pages) {
  const outPath = path.join(ROOT, p.file);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, layout(p), "utf8");
  console.log("wrote", p.file);
}
