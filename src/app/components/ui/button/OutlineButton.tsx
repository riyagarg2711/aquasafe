type OutlineButton = {
  text: string;
  onClick?: () => void;
};

const OutlineButton = ({ text, onClick }: OutlineButton) => {
  return (
    <button
      onClick={onClick}
      className="bg-white group text-black100 border-1 border-secondary hover:bg-secondary filterHover py-2 px-3 rounded-lg flex item-center hover:text-white transition duration-300 cursor-pointer gap-2 font-medium"
    >
      {text}
    </button>
  );
};

export default OutlineButton;
