export function do_<A>(k: () => A): A {
  return k()
}

export type ObjectOfMap<T extends Map<any, any>> =
  T extends Map<string, infer V> ?
  Record<string, V> : never

export function objectOfMap<V>(m: Map<string, V>): ObjectOfMap<Map<string, V>> {
  return Object.fromEntries(m)
}

export type Codomain<T extends (...xs: any) => any> =
  T extends (...xs: any) => infer B ?
  B : never
