export type Photo = { file: string; caption: string };
export type Block = { type: 'text'; text: string } | { type: 'photos'; photos: Photo[] };
export type Tab = { name: string; heading: string; blocks: Block[] };

const p = (file: string, caption = ''): Photo => ({ file, caption });

export const album = {
  title: '高尾山登山',
  subtitle: '裏高尾・日影沢から、紅葉と富士山の山頂へ',
  dateLabel: '2026年11月14日',
  place: '高尾山',
  summary:
    '紅葉シーズンの高尾山を、人の少ない裏高尾・日影沢ルートから登りました。山頂では紅葉と富士山の絶景、下山後はシェフのお家でイタリアンランチ。',
  hero: 'IMG_1263.jpg',
};

export const tabs: Tab[] = [
  {
    name: '登山',
    heading: '登山',
    blocks: [
      {
        type: 'text',
        text: '今回は紅葉シーズン真っ只中の高尾山。正面の登山口はかなりの混雑が予想されるため、いつもとは少し違う、裏高尾の日影沢から登ることにしました。',
      },
      { type: 'photos', photos: [p('IMG_1224.jpg'), p('IMG_1234.jpg')] },
      {
        type: 'text',
        text: '登山道に入ると、街の喧騒から離れ、一気に自然の中へ。沢を流れる水は驚くほどきれいで、木々の間を歩きながら聞こえてくる水のせせらぎがとても心地よく感じられます。',
      },
      { type: 'photos', photos: [p('IMG_1229.jpg')] },
      {
        type: 'text',
        text: '観光地として有名な高尾山ですが、こちらのルートはすれ違う人もほとんどおらず、山道も意外と本格的。普段イメージする高尾山とはまた違った表情を楽しむことができます。',
      },
      { type: 'photos', photos: [p('IMG_1236.jpg'), p('IMG_1238.jpg')] },
      {
        type: 'text',
        text: '紅葉シーズンにもかかわらず、人混みを気にすることなく、自分たちのペースで歩けるのもこのルートの魅力。ひんやりとした山の空気を感じながら、ゆっくりと自然を楽しみ、山頂を目指しました。',
      },
      { type: 'photos', photos: [p('IMG_1241.jpg')] },
      {
        type: 'text',
        text: '同じ山でも、登るルートを変えるだけで、まったく違った景色や楽しみ方に出会えるものです。',
      },
    ],
  },
  {
    name: '頂上',
    heading: '頂上',
    blocks: [
      {
        type: 'text',
        text: '静かな山道を抜け、いよいよ高尾山の山頂に到着。先ほどまでの静けさとは打って変わり、山頂は紅葉を楽しむ大勢の人たちで大混雑でした。',
      },
      {
        type: 'text',
        text: '登山道の途中ではまだ緑の木々が多く見られましたが、山頂まで来ると紅葉もだいぶ進んでいました。鮮やかに色づいた赤い葉と、まだ緑を残している木々。そのコントラストがとても美しく、秋ならではの景色が広がっていました。',
      },
      { type: 'photos', photos: [p('IMG_1258.jpg'), p('IMG_1285.jpg')] },
      { type: 'text', text: 'そして、みんなで登頂の記念撮影。' },
      { type: 'photos', photos: [p('IMG_1263.jpg')] },
      {
        type: 'text',
        text: 'この日は天気にも恵まれ、めったにないほどきれいに富士山を見ることができました。富士山が見える場所にはたくさんの人が並び、みんな思い思いに写真を撮っていました。',
      },
      { type: 'photos', photos: [p('IMG_1262.jpg')] },
      {
        type: 'text',
        text: '紅葉の鮮やかな赤、木々の深い緑、遠くにそびえる富士山の青、そしてどこまでも広がる青空。それぞれの色が重なり合い、いつまでも眺めていたくなるような美しい風景でした。',
      },
      {
        type: 'text',
        text: '登山の疲れも忘れてしまうほどの絶景。紅葉と富士山を一緒に楽しむことができた、最高の山頂でした。',
      },
    ],
  },
  {
    name: 'ランチ',
    heading: 'ランチ',
    blocks: [
      {
        type: 'text',
        text: '山頂からの美しい景色を満喫した後は、ケーブルカーを使って麓まで降りてきました。登りは本格的な山道を楽しみ、帰りはのんびりと。そんな気軽さも高尾山の魅力のひとつです。',
      },
      { type: 'photos', photos: [p('IMG_1345.jpg')] },
      {
        type: 'text',
        text: 'そして、下山後はいつも通りシェフのお家へ。登山の後のお楽しみ、イタリアンランチです。',
      },
      { type: 'photos', photos: [p('IMG_1349.jpg'), p('IMG_1354.jpg')] },
      {
        type: 'text',
        text: '今回も食卓には豪華な料理の数々が並びました。特にアクアパッツァは絶品！ まるでイタリアンレストランに食事に来たかのような、本格的なプロの味です。登山でお腹を空かせた後にいただく料理は、また格別です。',
      },
      { type: 'photos', photos: [p('IMG_1353.jpg')] },
      {
        type: 'text',
        text: 'みんなで山を登り、美しい紅葉を眺め、雲のないきれいな富士山を楽しみ、最後はおいしい料理を囲む。',
      },
      {
        type: 'text',
        text: '自然と仲間とおいしい食事。秋の休日を存分に満喫した、最高の一日でした。',
      },
    ],
  },
];
