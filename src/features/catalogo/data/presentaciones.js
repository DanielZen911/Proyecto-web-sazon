import doriaLogo from '@/assets/images/doriapng.png'
import noelLogo from '@/assets/images/noel.svg'
import nutresaLogo from '@/assets/images/nutresa.png'
import pietranLogo from '@/assets/images/pietran.png'
import zenuLogo from '@/assets/images/zenu.png'

export const PRESENTACIONES_SEMILLA = [
  {
    id: 'pre-01',
    producto: 'Café Sello Rojo Tradicional',
    marca: 'Sello Rojo',
    logoMarca: nutresaLogo,
    presentacion: 'Bolsa laminada',
    cantidad: 500,
    unidadMedida: 'gramos',
    disponible: true,
  },
  {
    id: 'pre-02',
    producto: 'Chocolatina Jet Leche',
    marca: 'Jet',
    logoMarca: nutresaLogo,
    presentacion: 'Display comercial',
    cantidad: 24,
    unidadMedida: 'unidades',
    disponible: true,
  },
  {
    id: 'pre-03',
    producto: 'Galletas Noel Saltín',
    marca: 'Noel',
    logoMarca: noelLogo,
    presentacion: 'Caja corrugada',
    cantidad: 12,
    unidadMedida: 'cajas',
    disponible: true,
  },
  {
    id: 'pre-04',
    producto: 'Jamón Pietrán Pechuga de Pavo',
    marca: 'Pietrán',
    logoMarca: pietranLogo,
    presentacion: 'Empaque al vacío',
    cantidad: 250,
    unidadMedida: 'gramos',
    disponible: true,
  },
  {
    id: 'pre-05',
    producto: 'Bebida Chocolisto Líquida',
    marca: 'Chocolisto',
    logoMarca: nutresaLogo,
    presentacion: 'Botella PET',
    cantidad: 200,
    unidadMedida: 'mililitros',
    disponible: true,
  },
  {
    id: 'pre-06',
    producto: 'Pasta Doria Spaghetti Clásica',
    marca: 'Doria',
    logoMarca: doriaLogo,
    presentacion: 'Bolsa plástica',
    cantidad: 500,
    unidadMedida: 'gramos',
    disponible: true,
  },
  {
    id: 'pre-07',
    producto: 'Salchicha Tradicional Zenú',
    marca: 'Zenú',
    logoMarca: zenuLogo,
    presentacion: 'Paquete sellado',
    cantidad: 500,
    unidadMedida: 'gramos',
    disponible: false,
  },
]