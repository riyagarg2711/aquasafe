type PrimaryButtonProps = {
  text: string;
  bApply?: boolean;
  disable?: string;
};

const SubmitPrimaryButton = ({
  text,
  bApply = false,
  disable = "",
}: PrimaryButtonProps) => {
  return (
    <button
      className={`bg-secondary inline-block text-white py-2 px-3 rounded-lg item-center hover:bg-white hover:text-secondary transition-all duration-300 cursor-pointer font-medium ${
        bApply ? "border-secondary border-1" : ""
      } ${disable}`}
      type="submit"
    >
      {text}
    </button>
  );
};

export default SubmitPrimaryButton;
