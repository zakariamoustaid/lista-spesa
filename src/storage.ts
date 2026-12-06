export type Product = { id: string; name: string }
export type Entry = { productId: string; purchased: boolean }
export type Data = { products: Product[]; list: Entry[] }
const KEY = 'shopping-list-data-v2'
const LEGACY_KEY = 'shopping-list-data-v1'

const DEFAULT_PRODUCTS = [
  'Acqua', 'Latte', 'Pane', 'Pasta', 'Riso', 'Farina', 'Zucchero', 'Sale', 'Olio extravergine d’oliva', 'Aceto',
  'Caffè', 'Tè', 'Cereali', 'Fette biscottate', 'Biscotti', 'Marmellata', 'Miele', 'Cioccolato', 'Cacao', 'Lievito',
  'Uova', 'Burro', 'Yogurt', 'Formaggio grattugiato', 'Mozzarella', 'Parmigiano', 'Ricotta', 'Prosciutto cotto', 'Prosciutto crudo', 'Salame',
  'Pollo', 'Manzo', 'Pesce', 'Tonno in scatola', 'Legumi', 'Ceci', 'Fagioli', 'Passata di pomodoro', 'Pelati', 'Pesto',
  'Insalata', 'Pomodori', 'Patate', 'Carote', 'Cipolle', 'Aglio', 'Zucchine', 'Melanzane', 'Peperoni', 'Cetrioli',
  'Broccoli', 'Spinaci', 'Funghi', 'Finocchi', 'Sedano', 'Zucca', 'Limoni', 'Mele', 'Banane', 'Arance',
  'Pere', 'Uva', 'Fragole', 'Kiwi', 'Pesche', 'Avocado', 'Aperitivo', 'Pane grattugiato', 'Piadine', 'Pizza surgelata',
  'Gelato', 'Verdure surgelate', 'Patatine', 'Cracker', 'Frutta secca', 'Succo di frutta', 'Bibita', 'Birra', 'Vino', 'Acqua frizzante',
  'Detersivo per piatti', 'Detersivo per bucato', 'Ammorbidente', 'Detergente per pavimenti', 'Spugne', 'Carta cucina', 'Carta igienica', 'Fazzoletti', 'Sapone mani', 'Shampoo',
  'Bagnoschiuma', 'Dentifricio', 'Spazzolini', 'Deodorante', 'Sacchetti per rifiuti', 'Pellicola trasparente', 'Carta forno', 'Alluminio', 'Pile', 'Detergente multiuso',
].map((name, index) => ({ id: `default-${String(index + 1).padStart(3, '0')}`, name }))

const emptyData = (): Data => ({ products: DEFAULT_PRODUCTS, list: [] })

export function loadData(): Data {
  try {
    // Replace the previous initial archive once; keep unrelated preferences such as the theme.
    localStorage.removeItem(LEGACY_KEY)
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyData()
    const value: unknown = JSON.parse(raw)
    if (!value || typeof value !== 'object') return emptyData()
    const v = value as Record<string, unknown>
    const products = Array.isArray(v.products) ? v.products.filter((p): p is Product => !!p && typeof p.id === 'string' && typeof p.name === 'string' && !!p.name.trim()) : []
    const ids = new Set(products.map(p => p.id))
    const seen = new Set<string>()
    const list = Array.isArray(v.list) ? v.list.filter((e): e is Entry => !!e && typeof e.productId === 'string' && ids.has(e.productId) && !seen.has(e.productId) && (seen.add(e.productId), true)).map(e => ({ productId: e.productId, purchased: e.purchased === true })) : []
    return { products, list }
  } catch { return emptyData() }
}

export function saveData(data: Data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); return true } catch { return false }
}
