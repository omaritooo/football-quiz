import { Link } from "react-router-dom";
import Image from "@/assets/images/whoareya.jpg";

interface Props {
  url: string;
  title: string;
  description: string;
}

export const GameCards = ({ url, title, description }: Props) => {
  return (
    <Link
      to={url}
      className="group relative w-80 h-80 overflow-hidden rounded-2xl bg-card border border-border transition-all hover:scale-105 hover:shadow-xl hover:border-primary/50"
    >
      <img
        src={Image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="relative z-10 flex flex-col justify-end h-full p-6">
        <h2 className="text-2xl font-bold mb-2 text-white">{title}</h2>
        <p className="text-white/80 text-sm">{description}</p>
      </div>
      <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
    </Link>
  );
};
