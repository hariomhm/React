import { useTheme } from "../contexts/Theme";
import { ToggleButton } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import Navlinks from "./Navlinks";

const Header = () => {
  const { theme, darkTheme, lightTheme } = useTheme();

  const changeTheme = () => {
    if (theme === "dark") {
      lightTheme();
    } else {
      darkTheme();
    }
  };

  return (
    <div className="w-full grid grid-cols-5 bg-olive-700 py-1 shadow-md text-slate-700 sticky top-0 dark:bg-slate-700 dark:text-white">
      <div className="w-full grid col-span-1 place-items-center">
        <img src="/vite.svg" className="w-12" alt="logo" />
      </div>

      <div className="w-full grid col-span-3 place-items-center">
        <ul className="w-full flex justify-around items-center">
          <Navlinks />
        </ul>
      </div>

      <div className="w-full grid col-span-1 place-items-center">
        <div className="w-full flex gap-5 items-center">
          <div>
            <ToggleButton
              value=""
              selected={theme === "dark"}
              onChange={changeTheme}
            >
              {theme === "dark" ? <DarkModeIcon /> : <LightModeIcon />}
            </ToggleButton>
          </div>
          <div className="flex items-center gap-1">
            <AccountCircleOutlinedIcon />
            Login
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
