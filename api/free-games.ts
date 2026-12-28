import { fetchJSON, json, upstreamError } from './_lib/http.js'

interface Game {
  id: number
  title: string
  thumbnail: string
  short_description: string
  game_url: string
  genre: string
  platform: string
  publisher: string
  release_date: string
}

/** GET /api/free-games?platform=all|pc|browser → juegos free to play populares (FreeToGame). */
export async function GET(request: Request): Promise<Response> {
  const p = new URL(request.url).searchParams.get('platform')
  const platform = p === 'pc' || p === 'browser' ? p : 'all'
  try {
    const games = await fetchJSON<Game[]>(`https://www.freetogame.com/api/games?platform=${platform}&sort-by=popularity`)
    const result = games.slice(0, 16).map(({ id, title, thumbnail, short_description, game_url, genre, platform, publisher, release_date }) => ({
      id, title, thumbnail, short_description, game_url, genre, platform, publisher, release_date,
    }))
    return json(result, { maxAge: 3600 })
  } catch (e) {
    return upstreamError(e)
  }
}
