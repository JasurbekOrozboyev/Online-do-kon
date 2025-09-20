import { Card, CardContent, Typography, Button, CardMedia } from '@mui/material';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: "Smart Watch",
    price: "299,000 so‘m",
    image: "https://100k.uz/storage/photos/682723.jpg",
    path: "/product/1"
  },
  {
    id: 2,
    name: "Bluetooth Quloqchin",
    price: "159,000 so‘m",
    image: "https://100k.uz/storage/photos/682724.jpg",
    path: "/product/2"
  },
  // ... boshqa mahsulotlar
];

function Elektronika() {
  return (
    <div className="p-4">
      {/* 🔙 Bosh sahifaga qaytish tugmasi */}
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

      {/* 🛍️ Mahsulotlar grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
            <CardContent className="text-center">
              <Typography variant="h6" sx={{ mb: 1 }}>
                {item.name}
              </Typography>
              <Typography color="text.secondary">{item.price}</Typography>
              <Button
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

export default Elektronika;
