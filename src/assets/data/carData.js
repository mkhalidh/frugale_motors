// import all images from assets/images directory
import img01 from "../all-images/cars-img/nissan-offer.png";
import img02 from "../all-images/cars-img/offer-toyota.png";
import img03 from "../all-images/cars-img/mercedes(1).png";
import img04 from "../all-images/cars-img/nissan-offer.png";
import img05 from "../all-images/cars-img/offer-toyota.png";
import img06 from "../all-images/cars-img/mercedes-offer.png";
import img07 from "../all-images/cars-img/toyota-offer-2.png";
import img08 from "../all-images/cars-img/mercedes-offer.png";

const carData = [
  {
    id: 1,
    brand: "Tesla",
    rating: 112,
    carName: "Frugale Malibu",
    imgUrl: img01,
    model: "Model 3",
    price: 50,
    speed: "20kmpl",
    gps: "GPS Navigation",
    seatType: "Heated seats",
    automatic: "Automatic",
    description:
      " Welcome to the future of automotive excellence – the Tesla Malibu. As you explore our car website, prepare to be captivated by the sleek design, cutting-edge technology, and unparalleled performance that define the Tesla Malibu. This electric marvel is not just a car; it's an embodiment of innovation and sustainable luxury.The Tesla Malibu boasts a design that seamlessly blends elegance with aerodynamic precision. Its striking exterior lines and smooth curves not only enhance its aesthetic appeal but also contribute to an efficient and streamlined driving experience. Step into a world where style meets sustainability, and every detail is crafted with precision. ",
  },

  {
    id: 2,
    brand: "Toyota",
    rating: 102,
    carName: "Frugale G3",
    imgUrl: img02,
    model: "Model-2022",
    price: 50,
    speed: "20kmpl",
    gps: "GPS Navigation",
    seatType: "Heated seats",
    automatic: "Automatic",
    description: 
"Introducing the Toyota Frugale G3, a true epitome of reliability and innovation. This sleek and stylish car seamlessly blends performance with practicality, offering a smooth and comfortable ride for drivers and passengers alike. With its fuel-efficient engine, the Toyota [Model Name] takes the lead in sustainability without compromising on power. The interior is thoughtfully designed, providing a spacious and comfortable environment equipped with cutting-edge technology, including a user-friendly infotainment system and advanced safety features. Whether navigating city streets or embarking on a road trip, the Toyota [Model Name] delivers a driving experience that combines efficiency, safety, and a touch of elegance. Get ready to redefine your journey with the Toyota ",
  },

  {
    id: 3,
    brand: "BMW",
    rating: 132,
    carName: "BMW X3",
    imgUrl: img03,
    model: "Model-2022",
    price: 65,
    speed: "20kmpl",
    gps: "GPS Navigation",
    seatType: "Heated seats",
    automatic: "Automatic",
    description:
      "Embark on a journey of sophistication and performance with the BMW X3, an epitome of dynamic elegance that defines the essence of luxury SUVs. As you navigate through our car website, discover the unparalleled blend of precision engineering, innovative technology, and refined design that sets the BMW X3 apart in the world of premium SUVs.The BMW X3 captivates with a design that marries athletic prowess with contemporary elegance. Its distinctive kidney grille, sculpted lines, and iconic BMW proportions command attention on the road. Immerse yourself in a world where aesthetics meet functionality, creating a visually stunning SUV that leaves a lasting impression.",
  },
];

export default carData;
