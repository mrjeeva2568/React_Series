import Itemlist from "./Itemlist";

const Resolist = ({ item, showItems, setShowItems }) => {
  return (
    <div className="w-8/12 mx-auto my-4 bg-white shadow-lg rounded-lg">
      {/* Accordion Header */}
      <div
        className="flex justify-between items-center p-5 cursor-pointer"
        onClick={setShowItems}
      >
        <h2 className="font-bold text-lg">
          {item.title} ({item.itemCards?.length})
        </h2>

        <span className="text-xl">
          {showItems ? "⌃" : "⌄"}
        </span>
      </div>

      {/* Accordion Body */}
      {showItems && (
        <div className="px-5 pb-4">
          {item.itemCards?.map((food) => (
            <Itemlist
              key={food.card.info.id}
              item={food.card.info}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Resolist;