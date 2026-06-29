/**
 * PROJETOS / PORTFÓLIO — fotografias reais de trabalhos da Marmovar.
 * Para adicionar um projeto: coloque a imagem em src/assets/projetos/, importe-a aqui
 * e acrescente uma entrada ao array. As imagens são otimizadas automaticamente (AVIF/WebP).
 */
import type { ImageMetadata } from 'astro';

import img1 from '../assets/projetos/img1.jpg';
import img2 from '../assets/projetos/img2-clean.jpg';
import img3 from '../assets/projetos/img3.jpg';
import img4 from '../assets/projetos/img4.jpg';
import img5 from '../assets/projetos/img5.jpg';
import img6 from '../assets/projetos/img6.jpg';
import img7 from '../assets/projetos/img7.jpg';
import img8 from '../assets/projetos/img8.jpg';
import img9 from '../assets/projetos/img9.jpg';
import img10 from '../assets/projetos/img10.jpg';

export type CategoriaSlug = 'cozinhas' | 'casas-de-banho';

export interface Categoria {
  slug: CategoriaSlug;
  nome: string;
}

export const categorias: Categoria[] = [
  { slug: 'cozinhas', nome: 'Cozinhas' },
  { slug: 'casas-de-banho', nome: 'Casas de banho' },
];

export interface Projeto {
  imagem: ImageMetadata;
  titulo: string;
  material: string;
  categoria: CategoriaSlug;
  alt: string;
}

export const projetos: Projeto[] = [
  {
    imagem: img7,
    titulo: 'Ilha em quartzito negro com veios dourados',
    material: 'Quartzito',
    categoria: 'cozinhas',
    alt: 'Ilha de cozinha em quartzito negro com veios dourados e aresta em cascata, com nicho revestido a madeira e torneira preta.',
  },
  {
    imagem: img9,
    titulo: 'Cozinha em quartzito negro e dourado',
    material: 'Quartzito',
    categoria: 'cozinhas',
    alt: 'Bancada de cozinha em quartzito negro com veios dourados sobre armários pretos, com lava-loiça integrado.',
  },
  {
    imagem: img1,
    titulo: 'Ilha escura com frente em cascata',
    material: 'Quartzito',
    categoria: 'cozinhas',
    alt: 'Ilha de cozinha em pedra escura com veios claros e aresta em cascata, com armários em nogueira e pavimento em espinha.',
  },
  {
    imagem: img4,
    titulo: 'Ilha em mármore branco e dourado',
    material: 'Mármore',
    categoria: 'cozinhas',
    alt: 'Ilha de cozinha em mármore branco com veios dourados e aresta em cascata, com bancos altos e frente em madeira.',
  },
  {
    imagem: img10,
    titulo: 'Ilha em travertino com madeira de carvalho',
    material: 'Travertino',
    categoria: 'cozinhas',
    alt: 'Ilha de cozinha em pedra clara tipo travertino com frente em madeira de carvalho e torneira preta.',
  },
  {
    imagem: img6,
    titulo: 'Ilha em pedra clara com ripado de madeira',
    material: 'Pedra clara',
    categoria: 'cozinhas',
    alt: 'Ilha de cozinha em pedra clara com aresta em cascata, placa de indução integrada e frente em ripado de madeira.',
  },
  {
    imagem: img5,
    titulo: 'Cozinha em U em quartzo branco',
    material: 'Quartzo',
    categoria: 'cozinhas',
    alt: 'Cozinha em U com bancada em quartzo branco, armários em antracite e branco e zona de bar.',
  },
  {
    imagem: img8,
    titulo: 'Revestimento de casa de banho em quartzito azul',
    material: 'Quartzito',
    categoria: 'casas-de-banho',
    alt: 'Parede de duche revestida a quartzito azul-esverdeado com veios brancos e ferrugem, em placas de grande formato.',
  },
  {
    imagem: img3,
    titulo: 'Bancada dupla de casa de banho em pedra clara',
    material: 'Pedra clara',
    categoria: 'casas-de-banho',
    alt: 'Bancada dupla de casa de banho em pedra clara com lavatórios integrados, torneiras pretas e espelhos ovais.',
  },
  {
    imagem: img2,
    titulo: 'Revestimento de casa de banho em mármore',
    material: 'Mármore',
    categoria: 'casas-de-banho',
    alt: 'Casa de banho revestida a mármore branco com veios cinzentos em paredes e pavimento.',
  },
];
