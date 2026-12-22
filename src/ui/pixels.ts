/** Drawing on the picture's own pixel grid: no smoothing, one unit is one chunky pixel. */

const GLYPHS: Record<string, string> = {
  A: 'ehhvhhh',
  B: 'uhhuhhu',
  C: 'ehggghe',
  D: 'uhhhhhu',
  E: 'vgguggv',
  F: 'vgguggg',
  G: 'ehgnhhe',
  H: 'hhhvhhh',
  I: 'e44444e',
  J: '72222ic',
  K: 'hikokih',
  L: 'ggggggv',
  M: 'hrllhhh',
  N: 'hpljhhh',
  O: 'ehhhhhe',
  P: 'uhhuggg',
  Q: 'ehhhlid',
  R: 'uhhukih',
  S: 'fgge11u',
  T: 'v444444',
  U: 'hhhhhhe',
  V: 'hhhhha4',
  W: 'hhhllla',
  X: 'hha4ahh',
  Y: 'hha4444',
  Z: 'v1248gv',
  0: 'ehjlphe',
  1: '4c4444e',
  2: 'eh1248v',
  3: 'v2421he',
  4: '26aiv22',
  5: 'vgu11he',
  6: '68guhhe',
  7: 'v124888',
  8: 'ehhehhe',
  9: 'ehhf12c',
  '.': '00000cc',
  ',': '0000c48',
  ':': '0cc0cc0',
  '/': '01248g0',
  '-': '000v000',
  '+': '044v440',
  '%': 'op248j3',
  "'": '4480000',
  '!': '4444404',
  '?': 'eh12404',
}

// Galmuri9 HUD bitmap subset, Lee Minseo, under public/fonts/Galmuri-OFL.txt.
const HANGUL: Record<string, string> = {
  가: '1f2012012012023022042182002',
  감: '1f20120130221c20000fe0820fe',
  강: '1f20120130221c200007c08207c',
  같: '1f20130221c20000fe0fc0800fe',
  갱: '1f50150170251c500007e08107e',
  거: '1f201201201e022022042182002',
  검: '1f201201e0221c20000fe0820fe',
  게: '1e502502503d025045045185005',
  격: '1f201e01202e1c20000fe002002',
  견: '1f201e01202e1c20020800800fe',
  결: '1f201e0221ce0020fe03e0c00fe',
  고: '0fe0020020020120120101ff000',
  곡: '0fe0020120101ff0000fe002002',
  골: '0fe0020121ff0000fe03e0c00fe',
  공: '0fe0020120101ff00007c08207c',
  과: '1f20120120120530420421fa002',
  관: '1f20120530421fa0020800800fe',
  구: '0fe0020020021ff010010010010',
  군: '0fe0020020021ff0100900800fe',
  귀: '1f20120120121fa042042042042',
  근: '0fe0020020021ff0000800800fe',
  금: '0fe0020020021ff0000fe0820fe',
  기: '1f2012012012022022042182002',
  길: '1f20120221c20000fe03e0c00fe',
  끌: '0ee0220221ff0000fe03e0c00fe',
  나: '1021021021021031021021fa002',
  난: '1021021031021fa0020800800fe',
  날: '1021031021fa0000fe03e0c00fe',
  낮: '1021021031021fa0000fe0280c6',
  넘: '10210210e1021f20000fe0820fe',
  네: '10510510511d1051051051f5005',
  녁: '10210e10210e1e20000fe002002',
  노: '0800800800800fe0100101ff000',
  녹: '0800800fe0101ff0000fe002002',
  놓: '0800800fe0101ff0100fe044038',
  누: '0800800800fe0001ff010010010',
  는: '0800800fe0001ff0000800800fe',
  다: '1f21021021021031021021f2002',
  당: '1f21021031021f200007c08207c',
  대: '1f51051051051071051051f5005',
  도: '0fe0800800800fe0100101ff000',
  돌: '0fe0800fe0101ff0fe03e0c00fe',
  두: '0fe0800800fe0001ff010010010',
  드: '0fe0800800800fe0000001ff000',
  들: '0fe0800fe1ff0000fe03e0c00fe',
  등: '0fe0800fe0001ff00007c08207c',
  따: '1fa1221221221231221221fa002',
  땅: '1fa1221231221fa00007c08207c',
  라: '1f20120121f21031021021f2002',
  래: '1f50150151f51071051051f5005',
  랜: '1f50151f71051f50050800800ff',
  레: '1e50250251e511d1051051e5005',
  례: '1e502503d1e510511d1051e5005',
  로: '0fe0020fe0800fe0100101ff000',
  록: '0fe03e0c00fe0101ff0000fe002',
  료: '0fe0020fe0800fe0440441ff000',
  루: '0fe0020fe0800fe0001ff010010',
  르: '0fe0020fe0800fe0000001ff000',
  른: '0fe03e0c00fe0001ff0000800fe',
  를: '0fe03e0c01ff0000fe03e0c00fe',
  리: '1f20120121f21021021021f2002',
  릭: '1f20121f21021f20000fe002002',
  마: '1f21121121121131121121f2002',
  막: '1f21121131121f20000fe002002',
  메: '1f511511511d1151151151f5005',
  면: '1f211e11211e1f20020800800fe',
  모: '0fe0820820820fe0100101ff000',
  무: '0fe0820820fe0001ff010010010',
  문: '0fe0820fe0001ff0100900800fe',
  물: '0fe0820fe1ff0100fe03e0c00fe',
  미: '1f21121121121121121121f2002',
  바: '1121121121f21131121121f2002',
  발: '1121f31121f20000fe03e0c00fe',
  방: '1121f21131121f200007c08207c',
  배: '1151151151f51171151151f5005',
  벽: '1121fe11211e1f20000fe002002',
  복: '0820fe0820fe0101ff0000fe002',
  분: '0820fe0820fe0001ff0100800fe',
  불: '0820fe0821ff0100fe03e0c00fe',
  붙: '0820fe0821ff0100fe0fc0800fe',
  비: '1121121121f21121121121f2002',
  빛: '1121f21121121f20100fe0280c6',
  사: '0420420420420a30a2112112002',
  산: '0420420430a21120020800800fe',
  상: '0420420430a211200007c08207c',
  석: '04204204e0a21120000fe002002',
  선: '04204204e0a21120020800800fe',
  섬: '04204204e0a21120000fe0820fe',
  세: '04504504505d0a50a5115115005',
  소: '0100100280440820100101ff000',
  속: '0100280c60101ff0000fe002002',
  솟: '0100280c60101ff0000100280c6',
  수: '0100280440820001ff010010010',
  스: '0100100280440820000001ff000',
  승: '0100280c60001ff00007c08207c',
  신: '0420420420a21120020800800fe',
  심: '0420420420a21120000fe0820fe',
  아: '0e21121121121131121120e2002',
  안: '0e21121131120e20020800800fe',
  앉: '0e21121131120e200009f08a0f1',
  암: '0e21121131120e20000fe0820fe',
  양: '0e21131121130e200007c08207c',
  어: '0e211211211e1121121120e2002',
  얼: '0e211e1120e20000fe03e0c00fe',
  에: '0e511511511d1151151150e5005',
  엔: '0e511511d1150e50050800800ff',
  역: '0e211e11211e0e20000fe002002',
  연: '0e211e11211e0e20020800800fe',
  염: '0e211e11211e0e20000fe0820fe',
  옛: '0e511d11511d0e50050100280c6',
  오: '07c08208208207c0100101ff000',
  올: '07c08207c0101ff0fe03e0c00fe',
  완: '0e21120e30421fa0020800800fe',
  왕: '0e21120e30421fa00007c08207c',
  왼: '0e21120e20421fa0020800800fe',
  요: '07c08208208207c0440441ff000',
  용: '07c08207c0441ff00007c08207c',
  우: '07c08208207c0001ff010010010',
  운: '07c08207c0001ff0100900800fe',
  울: '07c08207c1ff0100fe03e0c00fe',
  위: '0e21121120e20021fa042042042',
  유: '07c08208207c0001ff044044044',
  으: '07c08208208207c0000001ff000',
  은: '07c08207c0001ff0000800800fe',
  을: '07c08207c1ff0000fe03e0c00fe',
  음: '07c08207c0001ff0000fe0820fe',
  의: '0e21121121120e20020021fa002',
  이: '0e21121121121121121120e2002',
  일: '0e21121120e20000fe03e0c00fe',
  있: '0e21121121120e20000440aa111',
  자: '1f20420420420a30a2112112002',
  장: '1f20420430a211200007c08207c',
  잿: '1f50450470a51150050100280c6',
  저: '1f204204204e0a20a2112112002',
  적: '1f204204e0a21120000fe002002',
  전: '1f204204e0a21120020800800fe',
  절: '1f204e0a21120000fe03e0c00fe',
  접: '1f204e0a21120000820fe0820fe',
  져: '1f204204e0420a20ae112112002',
  조: '0fe0100280440820100101ff000',
  좁: '0fe0280c60101ff0820fe0820fe',
  종: '0fe0280c60101ff00007c08207c',
  준: '0fe0280c60001ff0100900800fe',
  중: '0fe0280c60001ff01007c08207c',
  지: '1f20420420420a20a2112112002',
  쪽: '0ee0440aa0101ff0000fe002002',
  차: '0e20021f20420430a20a2112002',
  천: '0421f204e0a21120020800800fe',
  체: '0e50051f504505d0a50a5115005',
  쳐: '0e20021f204e0420ae0a2112002',
  초: '0380000fe0100280d60101ff000',
  최: '0421f20420a21120420421fa002',
  추: '0100fe0100280c60001ff010010',
  충: '0100fe0280c61ff01007c08207c',
  측: '0100fe0280c60001ff0000fe002',
  치: '0e20021f20420420a20a2112002',
  침: '0421f20420a21120000fe0820fe',
  케: '1f50150151fd025025045185005',
  클: '0fe0020fe0021ff0fe03e0c00fe',
  태: '1f51051051f51071051051f5005',
  턴: '1f21021ee1021f20020800800fe',
  트: '0fe0800fe0800fe0000001ff000',
  틀: '0fe0fc0801ff0000fe03e0c00fe',
  틈: '0fe0fc0800fe1ff0000fe0820fe',
  파: '1fa0920920920930920921fa002',
  편: '1f20ae0a20ae1f20020800800fe',
  펼: '1f20ae0a20ae1f20fe03e0c00fe',
  포: '0fe0440440440fe0100101ff000',
  폭: '0fe0440fe0101ff0000fe002002',
  푸: '0fe0440440fe0001ff010010010',
  풍: '0fe0440fe0001ff01007c08207c',
  플: '0fe0440fe1ff0000fe03e0c00fe',
  피: '1fa0920920920920920921fa002',
  하: '0e20021fa0020e31121120e2002',
  할: '0421fa0e31120e20fe03e0c00fe',
  항: '0421fa0e31120e200007c08207c',
  해: '0e50051f50050e71151150e5005',
  행: '0451f50e71150e500007e08107e',
  향: '0421fb0e21130e200007c08207c',
  현: '0421f60e21160e20020800800fe',
  협: '0421f60e21160e20820fe0820fe',
  호: '0101ff00007c08207c0101ff000',
  혼: '0101ff08207c0101ff0000800fe',
  화: '0421fa0020e21130e20421fa002',
  황: '0421fa0930620421fa07c08207c',
  회: '0421fa0020e21120e20421fa002',
}

export class Pixels {
  readonly g: CanvasRenderingContext2D
  constructor(g: CanvasRenderingContext2D) {
    this.g = g
  }
  colour(c: string) {
    this.g.fillStyle = c
    return this
  }
  rect(x: number, y: number, w: number, h: number) {
    this.g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
  }
  frame(x: number, y: number, w: number, h: number) {
    this.rect(x, y, w, 1)
    this.rect(x, y + h - 1, w, 1)
    this.rect(x, y, 1, h)
    this.rect(x + w - 1, y, 1, h)
  }
  line(x0: number, y0: number, x1: number, y1: number, dash = 0) {
    x0 = Math.round(x0)
    y0 = Math.round(y0)
    x1 = Math.round(x1)
    y1 = Math.round(y1)
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))
    if (n > 4000) return
    for (let i = 0; i <= n; i++) {
      if (dash && Math.floor(i / dash) % 2) continue
      const t = n ? i / n : 0
      this.g.fillRect(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), 1, 1)
    }
  }
  circle(x: number, y: number, r: number, from = 0, to = Math.PI * 2, every = 1) {
    const n = Math.ceil((to - from) * r * 1.1)
    for (let i = 0; i <= n; i += every) {
      const a = from + ((to - from) * i) / n
      this.g.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), 1, 1)
    }
  }
  disc(x: number, y: number, r: number) {
    for (let j = -Math.floor(r); j <= r; j++) {
      const w = Math.floor(Math.sqrt(r * r - j * j))
      this.g.fillRect(Math.round(x) - w, Math.round(y) + j, w * 2 + 1, 1)
    }
  }
  /** align: 0 left, 0.5 centre, 1 right */
  text(s: string, x: number, y: number, align = 0, size = 1) {
    let cx = Math.round(x - width(s, size) * align)
    const top = Math.round(y)
    for (const ch of s.toUpperCase()) {
      const korean = HANGUL[ch]
      if (korean) {
        for (let r = 0; r < 9; r++) {
          const bits = Number.parseInt(korean.slice(r * 3, r * 3 + 3), 16)
          for (let b = 0; b < 9; b++) {
            if (bits & (256 >> b)) this.g.fillRect(cx + b * size, top + (r - 1) * size, size, size)
          }
        }
        cx += 10 * size
        continue
      }
      const rows = GLYPHS[ch]
      if (rows) {
        for (let r = 0; r < 7; r++) {
          const bits = Number.parseInt(rows[r], 32)
          for (let b = 0; b < 5; b++) {
            if (bits & (16 >> b)) this.g.fillRect(cx + b * size, top + r * size, size, size)
          }
        }
      }
      cx += 6 * size
    }
  }
  /** Text with a dark edge, readable over any part of the painting. */
  label(s: string, x: number, y: number, colour: string, ink: string, align = 0, size = 1) {
    this.colour(ink)
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
    ])
      this.text(s, x + dx, y + dy, align, size)
    this.colour(colour)
    this.text(s, x, y, align, size)
  }
}
export const width = (s: string, size = 1) =>
  Math.max(0, Array.from(s).reduce((w, c) => w + (HANGUL[c] ? 10 : 6), 0) - 1) * size
