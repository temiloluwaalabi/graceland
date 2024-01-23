import Link from "next/link";

interface TextBoxProps {
  textTitle: string;
  textDesc: string;
  btnTitle?: string;
  titleClass?: string;
  btnLink: string;
  secondDesc?: string;
  descClass?: string;
}
const TextBox = ({
  textTitle,
  textDesc,
  btnTitle,
  titleClass,
  btnLink,
  secondDesc,
  descClass,
}: TextBoxProps) => {
  return (
    <div className="flex flex-col gap-[30px]">
      <h4 className={`${titleClass}  mt-1`}>{textTitle}</h4>
      <div className={`${descClass}`}>
        <p className="body-normal">{textDesc}</p>
        <br />
        <p className="body-normal">{secondDesc}</p>
      </div>
      {btnTitle && (
        <Link href={btnLink}>
          <button className="body-medium flex items-center justify-center gap-[18px] px-[36px] py-[15px] md:py-[20px] rounded-[200px] bg-primary-500 text-white">
            {btnTitle}
          </button>
        </Link>
      )}
    </div>
  );
};

export default TextBox;
