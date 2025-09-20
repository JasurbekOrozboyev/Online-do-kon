import { IconButton } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <div className="flex justify-between items-center p-4">
        <div >
            <img className='w-15' src="./logo.png" alt="logo" /> 
        </div>
        <div className='text-[12px] font-bold mr-2'>
            Onlayn do'konimizga xush kelibsiz!
        </div>
    </div>
  );
}

export default ThemeToggle;
