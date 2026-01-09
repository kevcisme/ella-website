import { SpreadData } from './types';

export const portfolioSpreads: SpreadData[] = [
  {
    id: 0,
    leftPage: {
      id: 'cover-left',
      layout: 'full-image',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
      title: 'VOLUTAE CUPID EXERUM',
      subtitle: 'Designing Objects & Art',
    },
    rightPage: {
      id: 'cover-right',
      layout: 'title',
      title: 'PORTFOLIO',
      subtitle: 'ROBERT WILLIAM',
    },
  },
  {
    id: 1,
    leftPage: {
      id: 'spread1-left',
      layout: 'image-text',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      title: 'ROBERT WILLIAM',
      body: 'Zacks Cup Art Taste. Praesentra alae orienire non vestibulum maxi mi etiam porttitor nunc integer sit amet tincidunt.',
    },
    rightPage: {
      id: 'spread1-right',
      layout: 'full-image',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    },
  },
  {
    id: 2,
    leftPage: {
      id: 'spread2-left',
      layout: 'grid',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    },
    rightPage: {
      id: 'spread2-right',
      layout: 'image-text',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
      number: '01.',
      body: 'Vivamus venenatis, sapien eget tempus pretium, mauris quam sodales nisl, sit amet euismod nisi nulla vel risus.',
    },
  },
  {
    id: 3,
    leftPage: {
      id: 'spread3-left',
      layout: 'full-image',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      number: '02.',
      title: 'VOLUTAE CUPID EXERUM',
    },
    rightPage: {
      id: 'spread3-right',
      layout: 'grid',
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
    },
  },
  {
    id: 4,
    leftPage: {
      id: 'spread4-left',
      layout: 'image-text',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=80',
      body: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    },
    rightPage: {
      id: 'spread4-right',
      layout: 'full-image',
      image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&q=80',
    },
  },
  {
    id: 5,
    leftPage: {
      id: 'spread5-left',
      layout: 'full-image',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
      number: '03.',
    },
    rightPage: {
      id: 'spread5-right',
      layout: 'image-text',
      image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisi eget lacinia.',
    },
  },
  {
    id: 6,
    leftPage: {
      id: 'back-left',
      layout: 'title',
      title: 'PORTFOLIO',
    },
    rightPage: {
      id: 'back-right',
      layout: 'title',
      title: 'PORTFOLIO',
      subtitle: 'END',
    },
  },
];
