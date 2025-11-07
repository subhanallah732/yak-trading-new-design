


// import dubai_img1 from "@/public/dubai_assets/dubai_img1.jpeg"
// import dubai_img from "@/public/dubai_assets/dubai_img2.jpeg"
import dubai_img3 from "@/public/dubai_assets/dubai_image3.jpeg"
import dubai_img4 from "@/public/dubai_assets/dubai_image4.jpeg"
// import dubai_img5 from "@/public/dubai_assets/dubai_img5.jpeg"
import dubai_packing from "@/public/dubai_assets/dubai_packing.jpeg"




// lib/DubaiProducts.ts
export interface DubaiProduct {
  id: string;
  title: string;
  type: 'image' | 'video';
  src: string;
}

export const dubaiProducts: DubaiProduct[] = [
  // {
  //   id: '1',
  //   title: 'Dubai Sorted Items Overview',
  //   type: 'image',
  //   src: dubai_img.src
  // },
  {
    id: '2',
    title: 'Jacket & Coats',
    type: 'video',
    src: "dubai_assets/dubai_video1.mp4"
  },
  {
    id: '3',
    title: 'Quilt Mix',
    type: 'image',
    src: dubai_img3.src
  },
  {
    id: '4',
    title: 'Men Jacket',
    type: 'video',
    src: "dubai_assets/dubai_video4.mp4"
  },
  {
    id: '5',
    title: 'Quilt',
    type: 'image',
    src: dubai_img4.src
  },
  {
    id: '6',
    title: 'Blanket & Covers',
    type: 'video',
    src: "dubai_assets/dubai_video3.mp4"
  },
  // {
  //   id: '7',
  //   title: 'Dubai Sorted Items Overview',
  //   type: 'image',
  //   src: dubai_img1.src
  // },
  {
    id: '8',
    title: 'Adult Mix Jacket',
    type: 'video',
    src: "dubai_assets/dubai_video2.mp4"
  },
  {
    id: '9',
    title: 'Dubai Packing',
    type: 'image',
    src: dubai_packing.src
  }
  // {
  //   id: '9',
  //   title: 'Dubai Sorted Items Overview',
  //   type: 'image',
  //   src: dubai_img5.src
  // }
];