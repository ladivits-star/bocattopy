export type PreciosPizza = { grande: number; grandeBorde: number | null; familiar: number | null; familiarBorde: number | null };
export type Plato = { id: string; nombre: string; foto: string; precio?: number | null; antes?: number; detalle?: string; pizza?: PreciosPizza };
export type Categoria = { id: string; nombre: string; platos: Plato[] };

// Precios según el catálogo de WhatsApp (diciembre 2026).
// null = precio sin confirmar: la página muestra "Consultá el precio".
// Para completarlo, cambiá null por el número, sin puntos (ejemplo: 55000).
export const menu: Categoria[] = [
  {
    id: 'pizzas',
    nombre: 'Pizzas',
    platos: [
      { id: 'mozzarella', nombre: 'Pizza Mozzarella', foto: 'mozzarella', pizza: { grande: 30000, grandeBorde: null, familiar: null, familiarBorde: null } },
      { id: 'napolitana', nombre: 'Pizza Napolitana', foto: 'napolitana', pizza: { grande: 35000, grandeBorde: null, familiar: null, familiarBorde: null } },
      { id: 'pepperoni', nombre: 'Pizza Pepperoni', foto: 'pepperoni', pizza: { grande: 35000, grandeBorde: null, familiar: null, familiarBorde: null } },
      { id: 'mexicana', nombre: 'Pizza Mexicana', foto: 'mexicana', pizza: { grande: 35000, grandeBorde: null, familiar: null, familiarBorde: null } },
      { id: 'margarita', nombre: 'Pizza Margarita', foto: 'margarita', pizza: { grande: 35000, grandeBorde: null, familiar: null, familiarBorde: 55000 } },
      { id: 'choclo', nombre: 'Pizza Choclo con Panceta', foto: 'choclo', pizza: { grande: 35000, grandeBorde: null, familiar: null, familiarBorde: null } },
      { id: 'vegetariana', nombre: 'Pizza Vegetariana', foto: 'vegetariana', pizza: { grande: 35000, grandeBorde: null, familiar: null, familiarBorde: null } },
      { id: 'catupiry', nombre: 'Pizza Catupiry con Pollo', foto: 'catupiry', pizza: { grande: 40000, grandeBorde: null, familiar: null, familiarBorde: null } },
      { id: 'cuatro', nombre: 'Pizza Cuatro Quesos', foto: 'cuatro', pizza: { grande: 40000, grandeBorde: null, familiar: null, familiarBorde: null } },
      { id: 'carnivora', nombre: 'Pizza Carnívora', foto: 'carnivora', pizza: { grande: 50000, grandeBorde: null, familiar: null, familiarBorde: null } },
    ],
  },
  {
    id: 'hamburguesas',
    nombre: 'Hamburguesas',
    platos: [
      { id: 'megamuu', nombre: 'Megamuu Original', foto: 'megamuu', precio: 22000, antes: 25000, detalle: 'Pan brioche, carne casera, queso cheddar y bacon.' },
      { id: 'megamuu-lt', nombre: 'Megamuu Lechuga y Tomate', foto: 'megamuu-lt', precio: 22000, antes: 25000, detalle: '150 g de carne, doble cheddar, lechuga repollada y tomate.' },
      { id: 'mama', nombre: 'Mamá Querida', foto: 'mama', precio: 20000, detalle: 'En pan premium tostado.' },
      { id: 'julio', nombre: 'Julio César', foto: 'julio', precio: 20000, detalle: 'En pan premium tostado.' },
      { id: 'ipahague', nombre: 'Ipahague', foto: 'ipahague', precio: 15000, detalle: 'En pan especial tostado.' },
      { id: 'atomic', nombre: 'Mini Atomic', foto: 'atomic', precio: 10000, detalle: 'Pan suave y carne jugosa.' },
    ],
  },
  {
    id: 'combos',
    nombre: 'Combos',
    platos: [
      { id: 'combo-atomic', nombre: 'Combo Atomic', foto: 'combo-atomic', precio: 23000 },
      { id: 'combo-ipahague', nombre: 'Combo Ipahague', foto: 'combo-ipahague', precio: 28000 },
      { id: 'combo-mama', nombre: 'Combo Mamá Querida', foto: 'combo-mama', precio: 33000 },
      { id: 'combo-megaorig', nombre: 'Combo Megamuu Original', foto: 'combo-megaorig', precio: 35000 },
      { id: 'combo-julio', nombre: 'Combo Julio César', foto: 'combo-julio', precio: null },
      { id: 'combo-megamuu', nombre: 'Combo Megamuu', foto: 'combo-megamuu', precio: null },
    ],
  },
  {
    id: 'lomitos',
    nombre: 'Lomitos',
    platos: [
      { id: 'kavara', nombre: 'Kavara (Chivito)', foto: 'kavara', precio: 40000, antes: 45000, detalle: 'Para 2 a 3 personas. Doble feta de carne de lomito, 2 huevos, panceta, aceitunas, lechuga y tomate.' },
      { id: 'lomito-arabe', nombre: 'Lomito Árabe', foto: 'lomito-arabe', precio: 29000, antes: 30000 },
      { id: 'sandwich', nombre: 'Sándwich de Lomito', foto: 'sandwich', precio: 29000, antes: 30000 },
    ],
  },
  {
    id: 'panchos',
    nombre: 'Super Panchos',
    platos: [
      { id: 'pancho-simple', nombre: 'Super Pancho Simple', foto: 'pancho-simple', precio: 10000, detalle: 'Mayonesa y ketchup.' },
      { id: 'pancho-papitas', nombre: 'Super Pancho con Papitas', foto: 'pancho-papitas', precio: 12000, detalle: 'Mayonesa, ketchup y papitas.' },
      { id: 'pancho-cheddar', nombre: 'Super Pancho con Cheddar', foto: 'pancho-cheddar', precio: 15000, detalle: 'Mayonesa, ketchup, papitas y cheddar.' },
    ],
  },
  {
    id: 'papas',
    nombre: 'Papas y aros',
    platos: [
      { id: 'aros', nombre: 'Aros de Cebolla', foto: 'aros', precio: 10000 },
      { id: 'papas-cheddar', nombre: 'Papas con Cheddar', foto: 'papas-cheddar', precio: 15000 },
      { id: 'papas-bacon', nombre: 'Papas con Cheddar y Panceta', foto: 'papas-bacon', precio: 20000 },
      { id: 'papas-medianas', nombre: 'Papas Medianas', foto: 'papas-medianas', precio: 10000 },
      { id: 'papas-grandes', nombre: 'Papas Grandes', foto: 'papas-grandes', precio: 13000 },
    ],
  },
];
