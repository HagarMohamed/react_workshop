import { Link } from "react-router-dom";

// The Honista logo: a gradient square with an "H" and the app name.
function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400 font-bold text-white">
        H
      </div>
      <Link to={"/home"}>
      <span className="text-lg font-semibold text-slate-800">Honista</span></Link>
    </div>
  );
}

export default Logo;
