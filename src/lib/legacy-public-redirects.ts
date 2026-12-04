// Historical URLs reported by Search Console. Destinations are current public routes.
const legacyPaths = new Map([
  ['/ja/クッキー生地のパッションフルーツパイ', '/ja/パッションフルーツパイのレシピ/'],
  ['/ja/グリメイス風ベリースムージーのレシピ', '/ja/ミルクセーキ-しかめっ面-マクドナルド/'],
  ['/ja/ぶた首肉のオーブン焼きボンディオラ', '/ja/ポークボンディオーラのレシピ/'],
  ['/category/recetas', '/es/recetas'],
  ['/mc-escuela', '/es/que-puedo-cocinar'],
  ['/category/cenas-ligeras', '/es/colecciones/cenas-faciles-y-rapidas'],
  ['/category/ciencia-gastronomica', '/es/politica-editorial'],
  ['/category/guia-de-compra', '/es/que-puedo-cocinar'],
  ['/category/sopas-y-cremas', '/es/categorias/sopas-y-cremas'],
  ['/category/platos-fuertes', '/es/categorias/platos-principales'],
  ['/deliciosa-receta-de-pollo-al-limon-y-miel-con-esparragos-asados', '/pollo-al-limon-y-miel-con-esparragos-asados/'],
  ['/receta-de-risotto-de-mar/feed', '/receta-de-risotto-de-mar/'],
  ['/category/aves', '/es/categorias/platos-principales'],
  ['/es/como-preparar-shakshuka', '/como-preparar-shakshuka/'],
  ['/category/salsas', '/es/categorias/salsas-y-aderezos'],
  ['/category/pastas', '/es/categorias/pastas'],
  ['/en/blog', '/en/recetas'],
  ['/de/nasi-goreng-indonesien', '/de/nasi-goreng-indonesischer-bratreis'],
  ['/en/matza-bread-recipe', '/en/homemade-matzah-bread'],
  ['/it/recipe-cards/hummus', '/it/ricetta-dellhummus/'],
  ['/de/page/16', '/de/recetas'],
  ['/ja/page/16', '/ja/recetas'],
  ['/de/saft-gegen-krebs', '/de/regenbogensaft-rezept/'],
  ['/de/um', '/de/quienes-somos'],
  ['/en/anti-cancer-juice', '/en/rainbow-juice-recipe/'],
  ['/es/category/desayunos', '/es/categorias'],
])

export function legacyPublicRedirect(requestUrl: string): URL | null {
  const url = new URL(requestUrl)
  let path: string
  try {
    path = decodeURI(url.pathname).replace(/\/$/, '') || '/'
  } catch {
    return null
  }

  if ((path === '/' || path === '/es') && url.searchParams.get('s') === '{search_term_string}') {
    url.pathname = '/es'
    url.searchParams.delete('s')
    return url
  }

  const target = legacyPaths.get(path)
  if (!target) return null
  url.pathname = target
  return url
}
