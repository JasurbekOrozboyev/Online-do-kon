import { useTheme } from '@mui/material/styles';
import { Typography } from '@mui/material';

function Footer() {
  const theme = useTheme();

  const sections = [
    {
      title: "Tezkor yetkazib berish xizmati",
      description: "Buyurtmangiz O'zbekistonning barcha viloyatlariga 3 kun ichida yetqazib beriladi"
    },
    {
      title: "To'lov istalgan usulda",
      description: "Buyurtmani oldindan Click, Payme yoki qo'lingizga olganingizdan keyin amalga oshiring."
    },
    {
      title: "Mijozlarni rag'batlantirish tizimi",
      description: "Doimiy mijozlar uchun sovg'alar va bonuslar taqdim etiladi"
    }
  ];

  return (
    <footer className="mt-10 py-8 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {sections.map((item, index) => (
          <div key={index}>
            <Typography
              variant="subtitle1"
              sx={{ color: theme.palette.text.primary }}
              className="font-bold mb-2 "
            >
              <p className='font-bold'>{item.title}</p>
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.text.secondary }}
              className="text-sm"
            >
              {item.description}
            </Typography>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center text-xs text-gray-600 dark:text-gray-400">
        © {new Date().getFullYear()} Onlayn Do‘kon. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}

export default Footer;
