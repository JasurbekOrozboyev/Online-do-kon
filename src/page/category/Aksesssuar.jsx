import { Card, CardContent, Typography, Button, CardMedia } from '@mui/material';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: "Smart WatchAyollar va qizlar uchun 'Allohning 99 ismi' yozilgan zargarlik buyumi",
    price: "49,000 so‘m",
    image: "https://100k.website.yandexcloud.net/resized/1000x1000/products/images/Wkoe4xO8ZX0GCpFcf4R4O5oPY5rjnj7JWVW4DMnS.jpg.webp",
    info: " Allohning 99 go'zal ismi bitilgan marjonli zanjir. Ushbu zanjir nafaqat diniy ahamiyatga ega, balki uning nafis dizayni va yuqori sifatli materiallari uni har qanday kiyimga mos keladigan zamonaviy aksessuarga aylantiradi. Marjonli zanjirlar turli ranglarda va uslublarda mavjud bo'lib, har bir kishi o'ziga mosini topishi mumkin. Ushbu zanjirni taqish nafaqat sizning ishonchingizni ifodalaydi, balki sizning shaxsiy uslubingizni ham ta'kidlaydi.",
    path: "https://100k.uz/oqim/682876"
  },
  {
    id: 2,
    name: "Erkaklar va ayollar uchun AMPLI magnitli bilaguzuk - Tabiiy energiya va stressni yengillashtirish",
    price: "29,000 so‘m",
    image: "https://100k.website.yandexcloud.net/resized/1000x1000/products/images/IR6din2mVf2pVbGW3yxqGzkT3EoAxnqBsxSN4MsR.png.webp",
    info: " AMPLI magnitli bilaguzuk - bu nafaqat zamonaviy aksessuar, balki tabiiy energiya manbai. Ushbu bilaguzukda joylashgan magnitlar tananing muhim nuqtalariga ta'sir qilib, qon aylanishini yaxshilaydi va stressni kamaytirishga yordam beradi. Uning ergonomik dizayni va yuqori sifatli materiallari uni kundalik taqish uchun ideal qiladi. AMPLI bilaguzukni taqish orqali siz nafaqat o'zingizni yanada yaxshi his qilasiz, balki o'z uslubingizni ham namoyish etasiz.",
    path: "https://100k.uz/oqim/682874"
  },
  // ... boshqa mahsulotlar
];

function Accessories() {
  return (
    <div className="p-4">
      <div className="mb-6">
        <Button
          variant="outlined"
          color="primary"
          component={Link}
          to="/"
          sx={{ textTransform: 'none' }}
        >
          ← Bosh sahifaga qaytish
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((item) => (
          <Card key={item.id} className="hover:shadow-xl transition duration-300">
            
            <Link to={item.path}>
              <CardMedia
                component="img"
                height="180"
                image={item.image}
                alt={item.name}
              />
            </Link>
              <Typography color="text.secondary"><p className='text-2xl font-semibold text-green-500 ml-3 mt-2'>{item.price}</p></Typography>

            <CardContent className="text-center">
              <Typography variant="h6" sx={{ mb: 1 }}>
                <p className=''>{item.name}</p>
              </Typography>
              <h2 className='text-xl font-semibold font-serif'>Maxsulot haqida malumot</h2>
                <p className='text-justify text-[14px]'>
                  {item.info}
                </p>
              <Button target='_blank'
              variant="contained"
              sx={{
                mt: 2,
                backgroundColor: '#00C853', 
                color: '#ffffff',            
                '&:hover': {
                  backgroundColor: '#009624' 
                }
              }}
              component={Link}
              to={item.path}
            >
              Sotib olish
            </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Accessories;
