import Card from "../displayfetchedata/Card";

const List = ({ items }) => {
  return (
    <div>
      {items.map((item) => (
        <Card
          key={item.id}
          title={item.name}
          description={item.email}
        />
      ))}
    </div>
  );
};

export default List;