const Inputfield = () => {
  return (
    <form className="mt-1 relative w-[50%]">
      <input
        type="text"
        placeholder="Enter task to complete"
        className="w-full p-4 pr-16 rounded-full border-2 border-white outline-none"
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white px-4 py-1 rounded-full 
               transition-all duration-300 
               hover:bg-blue-500 hover:text-white hover:scale-105 
               active:scale-95 cursor-pointer"
      >
        Go
      </button>
    </form>
  );
};

export default Inputfield;
