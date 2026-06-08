const BILI_API = "https://api.bilibili.com"

export class BilibiliClient {
  private sessdata: string
  private biliJct: string
  private headers: Record<string, string>

  constructor(sessdata: string, biliJct = "") {
    this.sessdata = sessdata
    this.biliJct = biliJct
    this.headers = {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Referer: "https://www.bilibili.com",
      Cookie: `SESSDATA=${sessdata}${biliJct ? `; bili_jct=${biliJct}` : ""}`,
    }
  }

  private async get<T>(path: string, params?: Record<string, string>): Promise<T> {
    const url = new URL(`${BILI_API}${path}`)
    if (params) Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))

    const res = await fetch(url.toString(), { headers: this.headers })
    const data = await res.json()
    if (data.code !== 0) throw new Error(`Bilibili API error: ${data.code} ${data.message}`)
    return data.data
  }

  async getUserInfo(): Promise<{ mid: string; name: string; face: string }> {
    const data = await this.get<{ mid: number; uname: string; face: string }>("/x/web-interface/nav")
    return { mid: String(data.mid), name: data.uname, face: data.face }
  }

  async getFavoriteFolders(): Promise<{ id: number; title: string; cover: string; media_count: number }[]> {
    const info = await this.getUserInfo()
    const data = await this.get<{ list: { id: number; title: string; cover: string; media_count: number }[] }>(
      "/x/v3/fav/folder/created/list-all",
      { up_mid: info.mid }
    )
    return data.list || []
  }

  async getFavoriteVideos(mediaId: number, page = 1, pageSize = 20) {
    const data = await this.get<{
      medias: { id: number; bvid: string; title: string; cover: string; duration: number; ctime: number; owner: { name: string; mid: number } }[]
      has_more: boolean
    }>("/x/v3/fav/resource/list", {
      media_id: String(mediaId),
      pn: String(page),
      ps: String(pageSize),
    })
    return data
  }

  async getWatchLater() {
    const data = await this.get<{
      list: { id: number; bvid: string; title: string; pic: string; duration: number; ctime: number; owner: { name: string; mid: number } }[]
    }>("/x/v2/history/toview")
    return data.list || []
  }

  async getFollowings(page = 1, pageSize = 50) {
    const info = await this.getUserInfo()
    const data = await this.get<{
      list: { mid: number; uname: string; face: string; mtime: number }[]
      total: number
    }>("/x/relation/followings", {
      vmid: info.mid,
      pn: String(page),
      ps: String(pageSize),
    })
    return data
  }

  async getVideoSubtitle(bvid: string, cid: number) {
    try {
      const data = await this.get<{ subtitle: { subtitles: { subtitle_url: string }[] } }>(
        "/x/player/wbi/v2",
        { bvid, cid: String(cid) }
      )
      if (data.subtitle?.subtitles?.length > 0) {
        const subUrl = data.subtitle.subtitles[0].subtitle_url
        const res = await fetch(subUrl.startsWith("http") ? subUrl : `https:${subUrl}`)
        const subData = await res.json()
        return (subData.body as { content: string }[]).map((b) => b.content).join(" ")
      }
    } catch {
      // fallback to no subtitle
    }
    return null
  }
}
