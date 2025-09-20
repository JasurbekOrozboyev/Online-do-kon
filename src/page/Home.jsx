import { Link } from 'react-router-dom';

const categories = [
  {
    name: "Aksessuarlar",
    path: "/category/accessories",
    image: "https://100k.website.yandexcloud.net/resized/250x250/categories/image/0XMzvntSF82VSJwpzEDGRixDA7NYn0w412esrkDn.png.webp"
  },
  {
    name: "Elektronika",
    path: "/category/electronics",
    image: "https://100k.website.yandexcloud.net/resized/250x250/categories/image/zI9pQe81p9guKwyRKkKtPNckk8dcBTmL1LNMsVLu.png.webp"
  },
  {
    name: "Kitoblar",
    path: "/category/Kitoblar",
    image: "https://100k.website.yandexcloud.net/resized/250x250/categories/image/wUSU957NkmYZQnrWZdbUEdirXVpEOFVmjOP713NC.png.webp"
  },
  {
    name: "Maishiy texnika",
    path: "/category/Maishiy",
    image: "https://100k.website.yandexcloud.net/resized/250x250/categories/image/q4UfiUFG85zdjRIYZsZ5ue2LNrT3vUXT3Hu3miZ1.png.webp"
  },
  {
    name: "Qurilish va ta'mirlash",
    path: "/category/Qurilish",
    image: "https://100k.website.yandexcloud.net/resized/250x250/categories/image/BrqBDxa1UFgyeyoYbuCklNnghQ53F4TFZR9QcjG2.png.webp"
  },
  {
    name: "Xobbiy va ijod",
    path: "/category/Xobbiy",
    image: "https://100k.website.yandexcloud.net/resized/250x250/categories/image/UWZjenO5UcTaE6ROkScB5gnAr6bAxVXhPglbAGVw.png.webp"
  },
];

function Home() {
  return (
    <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {categories.map((cat, index) => (
        <Link
          key={index}
          to={cat.path}
          className="bg-white font-serif dark:bg- hover:bg-gray-100 dark:hover:bg- shadow p-4 rounded text-center flex flex-col items-center transition duration-200"
        >
          <img
            src={cat.image}
            alt={cat.name}
            className="w-25 h-25 mb-2 object-contain rounded-full"
          />
          <span className="text-lg font-semibold text-gray-800 dark:text-black">
            {cat.name}
          </span>
        </Link>
      ))}
    </div>
    </div>
  );
}

export default Home;
