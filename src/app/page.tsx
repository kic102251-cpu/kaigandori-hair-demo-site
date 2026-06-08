import Image from "next/image";
import {
  CalendarDays,
  Camera,
  Car,
  CheckCircle2,
  ChevronRight,
  Clock3,
  HeartHandshake,
  MapPinned,
  Phone,
  Scissors,
  Shirt,
  Stars,
  UserRoundCheck,
  Waves,
  Accessibility,
} from "lucide-react";
import {
  ActionLink,
  DemoNotice,
  MobileActions,
  SectionHeading,
  SiteFooter,
  SiteHeader,
} from "@/components/site-ui";
import { mapEmbedUrl, mapLink, photos, store } from "@/lib/site";

const facts = [
  [Clock3, "営業時間", store.hours],
  [CalendarDays, "定休日", store.closed],
  [Car, "駐車場", "広い駐車場あり"],
  [Accessibility, "店内", "バリアフリー対応"],
] as const;

const reasons = [
  {
    icon: Scissors,
    title: "お手入れ簡単カット",
    body: "家に帰ってからも扱いやすい髪型を、毎日の生活に合わせて提案。",
  },
  {
    icon: HeartHandshake,
    title: "丁寧なカウンセリング",
    body: "髪質、年齢、普段の手入れ、イベント予定まで聞きながら無理のないスタイルに。",
  },
  {
    icon: Accessibility,
    title: "高齢の方にもやさしい店内",
    body: "バリアフリー対応で、お子様から高齢の方まで通いやすい地域密着型の美容室。",
  },
  {
    icon: Car,
    title: "車で来店しやすい",
    body: "御浜町下市木の店舗。広い駐車場があり、家族での来店や送迎にも使いやすい。",
  },
  {
    icon: Shirt,
    title: "成人式・着付け対応",
    body: "成人式の前撮り、後撮り、当日の着付けやヘアメイク相談に対応。",
  },
  {
    icon: Camera,
    title: "Instagramで雰囲気が分かる",
    body: "成人式、着付け、ヘナ、ハイライト、営業案内などの発信導線を整備。",
  },
] as const;

const menu = [
  "カット",
  "カラー",
  "縮毛矯正",
  "ヘッドスパ",
  "マツエク",
  "着付け",
  "成人式前撮り",
] as const;

const instagramTopics = [
  "成人式",
  "着付け",
  "カット提案",
  "ヘナ",
  "ハイライト",
  "営業案内",
] as const;

const shopInfo = [
  ["店舗名", store.name],
  ["住所", store.address],
  ["電話番号", store.phone],
  ["補助電話", store.freeDial],
  ["営業時間", store.hours],
  ["定休日", store.closed],
  ["駐車場", store.parking],
  ["店内対応", store.accessibility],
  ["Instagram", store.instagramId],
] as const;

function ImageBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute bottom-3 right-3 rounded-full bg-white/86 px-3 py-1 text-[10px] font-bold text-bark/60 shadow-sm backdrop-blur">
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <DemoNotice />
      <SiteHeader />

      <main id="top">
        <section className="relative isolate overflow-hidden bg-cream">
          <div className="mx-auto grid w-full max-w-7xl gap-8 overflow-hidden px-4 pb-12 pt-8 sm:px-6 lg:min-h-[720px] lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:py-14">
            <div className="relative z-10 min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full border border-sea/20 bg-white px-4 py-2 text-[11px] font-bold tracking-[0.14em] text-sea shadow-sm">
                <Waves className="h-3.5 w-3.5" aria-hidden="true" />
                御浜町・海の近くの美容室
              </p>
              <h1 className="mt-6 font-serif text-[2.55rem] font-semibold leading-[1.25] text-bark sm:text-6xl lg:text-[4.45rem]">
                海の近くで、
                <span className="block text-sea">毎日の髪を</span>
                <span className="block text-sea">扱いやすく。</span>
              </h1>
              <p className="mt-5 max-w-2xl break-words text-base leading-8 text-bark/72 sm:text-lg sm:leading-9">
                <span className="block">御浜町で、子どもから高齢の方まで</span>
                <span className="block">通いやすい美容室。</span>
                <span className="block">カット、カラー、着付け、成人式の相談まで。</span>
                <span className="block">地域の人が長く通える場所として整えます。</span>
              </p>

              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <ActionLink href={`tel:${store.tel}`} icon={Phone}>
                  電話で予約する
                </ActionLink>
                <ActionLink href={store.instagramUrl} icon={Camera} secondary external>
                  Instagram DMで相談する
                </ActionLink>
                <ActionLink href={mapLink} icon={MapPinned} secondary external>
                  Googleマップで場所を見る
                </ActionLink>
              </div>

              <div className="mt-9 grid gap-3 sm:grid-cols-2">
                {facts.map(([Icon, label, value]) => (
                  <div key={label} className="flex items-center gap-3 border-l-4 border-sea/45 bg-white px-4 py-3 shadow-sm">
                    <Icon className="h-5 w-5 shrink-0 text-sea" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold text-wood">{label}</p>
                      <p className="mt-0.5 text-sm font-bold text-bark">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[420px] min-w-0 overflow-hidden rounded-lg bg-sand shadow-soft lg:min-h-[620px]">
              <Image
                src={photos.hero}
                alt="海の近くにあるバリアフリー対応美容室の外観イメージ"
                fill
                priority
                sizes="(min-width: 1024px) 54vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bark/62 to-transparent px-5 pb-5 pt-28 text-white">
                <p className="max-w-sm text-sm font-semibold leading-7">
                  駐車場から店内まで入りやすく、家族でも送迎でも使いやすい印象に。
                </p>
              </div>
              <ImageBadge>AI生成イメージ</ImageBadge>
            </div>
          </div>
        </section>

        <section id="reasons" className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="WHY KAIGAN DORI"
              title="毎日通う町の美容室として、選ばれる理由。"
              body="派手な美容室サイトではなく、御浜町で暮らす人が安心して予約できる情報を前に出します。"
            />

            <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map((item) => (
                <article key={item.title} className="border border-forest/10 bg-cream p-6 shadow-sm">
                  <item.icon className="h-7 w-7 text-sea" aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-bold text-bark">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-bark/66">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="paper-texture bg-sky py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
            <div className="relative min-h-[360px] overflow-hidden rounded-lg bg-sand shadow-soft sm:min-h-[480px]">
              <Image
                src={photos.interior}
                alt="淡いブルーとベージュを基調にした美容室店内イメージ"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <ImageBadge>AI生成イメージ</ImageBadge>
            </div>
            <div>
              <SectionHeading
                eyebrow="LOCAL SALON"
                title="子どもから高齢の方まで、同じ町で長く通える。"
                align="left"
              />
              <div className="mt-6 space-y-4 text-base leading-8 text-bark/72">
                <p>
                  海岸通り美容室は、御浜町下市木で営業する地域密着型の美容室です。バリアフリー対応や駐車場の使いやすさを前に出すことで、若い方だけでなく高齢の方やご家族にも伝わりやすくします。
                </p>
                <p>
                  サイト上では「流行の髪型」だけで押すのではなく、毎日の手入れがしやすいこと、相談しやすいこと、人生イベントにも頼れることを明確に見せます。
                </p>
              </div>
              <div className="mt-8">
                <ActionLink href={`tel:${store.tel}`} icon={Phone}>
                  髪の悩みを電話で相談する
                </ActionLink>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="bg-white py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="MENU"
                title="生活に合わせたメニューを、分かりやすく。"
                body="料金は掲載せず、詳しくはお問い合わせください。初めての方でも相談しやすい見せ方にします。"
                align="left"
              />
              <div className="mt-8">
                <ActionLink href={store.instagramUrl} icon={Camera} secondary external>
                  Instagram DMでメニュー相談
                </ActionLink>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {menu.map((item) => (
                <div key={item} className="flex min-h-20 items-center justify-between border border-forest/10 bg-cream px-5 py-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-sea" aria-hidden="true" />
                    <span className="text-base font-bold text-bark">{item}</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-wood" aria-hidden="true" />
                </div>
              ))}
              <div className="border border-sea/18 bg-sky px-5 py-5 sm:col-span-2">
                <p className="text-sm font-bold text-sea">詳しくはお問い合わせください</p>
                <p className="mt-2 text-sm leading-7 text-bark/66">
                  カラー、縮毛矯正、ヘッドスパ、マツエク、着付けなど、内容や所要時間は希望に合わせて相談できます。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="ceremony" className="bg-cream py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="SEIJINSHIKI & KITSUKE"
                title="成人式も、前撮りも、着付けも相談できる。"
                align="left"
              />
              <p className="mt-5 text-base leading-8 text-bark/70">
                成人式の前撮り、後撮り、当日の着付け、ヘアメイクまで相談できる導線を独立して設けます。家族が検索したときにも見つけやすく、電話とInstagram DMの両方から相談できる構成です。
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {["前撮り", "後撮り", "着付け", "ヘアメイク"].map((item) => (
                  <div key={item} className="border border-forest/10 bg-white px-5 py-4 text-base font-bold text-bark shadow-sm">
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <ActionLink href={`tel:${store.tel}`} icon={Phone}>
                  成人式について相談する
                </ActionLink>
                <ActionLink href={store.instagramUrl} icon={Camera} secondary external>
                  DMで写真や日程を相談
                </ActionLink>
              </div>
            </div>
            <div className="relative min-h-[380px] overflow-hidden rounded-lg bg-sand shadow-soft sm:min-h-[500px]">
              <Image
                src={photos.ceremony}
                alt="成人式の着付けとヘアメイク相談をイメージした美容室写真"
                fill
                sizes="(min-width: 1024px) 47vw, 100vw"
                className="object-cover"
              />
              <ImageBadge>AI生成イメージ</ImageBadge>
            </div>
          </div>
        </section>

        <section id="first" className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="FIRST VISIT"
              title="初めてでも、車でも、付き添いでも来やすい。"
              body="予約前に知りたい情報をひと目で整理します。スマホで見ても電話・DM・地図にすぐ移れる導線です。"
            />
            <div className="mt-11 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                ["駐車場", "広い駐車場があるため、車で来店しやすい。"],
                ["バリアフリー", "高齢の方や付き添いの方にも案内しやすい。"],
                ["高齢者対応", "お子様からお年寄りまで気軽に来られる店づくり。"],
                ["予約方法", "電話またはInstagram DMから相談可能。"],
              ].map(([title, body]) => (
                <article key={title} className="bg-sky p-6">
                  <UserRoundCheck className="h-7 w-7 text-sea" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-bold text-bark">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-bark/66">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="instagram" className="paper-texture bg-sky py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div className="relative min-h-[360px] overflow-hidden rounded-lg bg-sand shadow-soft sm:min-h-[460px]">
              <Image
                src={photos.tools}
                alt="ヘナカラーやハイライトなど美容室メニューの道具イメージ"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <ImageBadge>AI生成イメージ</ImageBadge>
            </div>
            <div>
              <SectionHeading
                eyebrow="INSTAGRAM"
                title="Instagramは、来店前の安心材料として見せる。"
                align="left"
              />
              <p className="mt-5 text-base leading-8 text-bark/70">
                投稿内容は、成人式・着付け・カット提案・ヘナ・ハイライト・営業案内の入口として整理します。サイトでは画像を転載せず、Instagramへ自然に誘導します。
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {instagramTopics.map((item) => (
                  <span key={item} className="rounded-full border border-sea/18 bg-white px-4 py-2 text-sm font-bold text-sea">
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-8">
                <ActionLink href={store.instagramUrl} icon={Camera} external>
                  Instagramを見る
                </ActionLink>
              </div>
            </div>
          </div>
        </section>

        <section id="access" className="bg-cream py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="SHOP INFO"
              title="店舗情報"
              body="営業時間、定休日、電話番号、住所、Googleマップを一画面にまとめます。"
            />

            <div className="mt-11 grid overflow-hidden bg-white shadow-soft lg:grid-cols-[.82fr_1.18fr]">
              <div className="p-6 sm:p-9">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-sky text-sea">
                  <MapPinned className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-serif text-3xl font-semibold text-bark">
                  {store.name}
                </h3>
                <dl className="mt-7 divide-y divide-forest/10 border-y border-forest/10">
                  {shopInfo.map(([label, value]) => (
                    <div key={label} className="grid gap-1 py-4 sm:grid-cols-[104px_1fr]">
                      <dt className="text-xs font-bold text-wood">{label}</dt>
                      <dd className="text-sm font-semibold leading-7 text-bark">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 grid gap-3">
                  <ActionLink href={`tel:${store.tel}`} icon={Phone}>
                    電話で予約する
                  </ActionLink>
                  <ActionLink href={mapLink} icon={MapPinned} secondary external>
                    Googleマップで場所を見る
                  </ActionLink>
                </div>
              </div>
              <div className="min-h-[420px] bg-sand">
                <iframe
                  title={`${store.name} 周辺地図`}
                  src={mapEmbedUrl}
                  className="h-full min-h-[420px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-sea py-16 text-white sm:py-22">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <Stars className="mx-auto h-8 w-8 text-white/78" aria-hidden="true" />
            <h2 className="mt-5 font-serif text-3xl font-semibold leading-[1.35] sm:text-5xl">
              髪のお悩みも、成人式のご相談もお気軽に。
            </h2>
            <p className="mt-4 text-base leading-8 text-white/82">
              御浜町で長く通える美容室として、予約しやすく、相談しやすく、場所が分かりやすいサイトへ。
            </p>
            <div className="mt-8 grid gap-3 sm:flex sm:justify-center">
              <ActionLink href={`tel:${store.tel}`} icon={Phone} secondary>
                電話で予約する
              </ActionLink>
              <ActionLink href={store.instagramUrl} icon={Camera} secondary external>
                Instagram DMで相談する
              </ActionLink>
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-bark px-6 text-sm font-bold text-white shadow-soft"
              >
                <MapPinned className="h-4 w-4" aria-hidden="true" />
                Googleマップで場所を見る
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileActions />
    </>
  );
}
