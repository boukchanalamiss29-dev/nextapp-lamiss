"use client";

import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

export default function Home() {
  return (

    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 p-10 bg-zinc-50 min-h-screen">

      <Card className="w-80 mx-auto shadow-lg rounded-lg hover:scale-105 transition-transform duration-300">
        <img
          src="https://images.asos-media.com/products/asos-design-pantalon-bouffant-a-enfiler/210559886-2?$n_480w$&wid=476&fit=constrain"
          alt="Lcwaikiki pants"
          className="w-full h-130 object-cover rounded-t-lg"
        />
        <Card.Body className="text-center">
          <Card.Title className="text-xl font-bold text-gray-800 mb-2">Lcwaikiki for Women</Card.Title>
          <Card.Text className="text-gray-500 text-sm mb-4">
            Discover the latest fashion trends.
          </Card.Text>
          <Button className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition">
            Shop Now
          </Button>
        </Card.Body>
      </Card>

      
      <Card className="w-80 mx-auto shadow-lg rounded-lg hover:scale-105 transition-transform duration-300">
        <img
          src="https://content.asos-media.com/-/media/homepages/unisex/generic-hp/oct-2024/28-brands-update/ww/promo_bau_hp_ww_04.jpg"
          alt="Mango"
          className="w-full h-130 object-cover rounded-t-lg"
        />
        <Card.Body className="text-center">
          <Card.Title className="text-xl font-bold text-gray-800 mb-2">Mango for Women</Card.Title>
          <Card.Text className="text-gray-500 text-sm mb-4">
            Discover the latest fashion trends.
          </Card.Text>
          <Button className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition">
            Shop Now
          </Button>
        </Card.Body>
      </Card>

      
      <Card className="w-80 mx-auto shadow-lg rounded-lg hover:scale-105 transition-transform duration-300">
        <img
          src="https://images.asos-media.com/products/asos-design-blazer-oversize-court-ajuste-bleu-pastel/210297106-2?$n_480w$&wid=476&fit=constrain"
          alt="Zara"
          className="w-full h-130 object-cover rounded-t-lg"
        />
        <Card.Body className="text-center">
          <Card.Title className="text-xl font-bold text-gray-800 mb-2">Zara for Women</Card.Title>
          <Card.Text className="text-gray-500 text-sm mb-4">
            Discover the latest fashion trends.
          </Card.Text>
          <Button className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition">
            Shop Now
          </Button>
        </Card.Body>
      </Card>

    </div>




  );
}