export let Btn = ({text}) => {
  {
    /* Login Button */
  }
  return (
    <button  className="w-full bg-linear-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 text-base">
      {text} →
    </button>
  );
};
