import { useNavigate } from "react-router-dom";
import CategoryCard from "../../components/category/CategoryCard";
import { useStore } from "../../store/useStore";

const categoriesData = [
  {
    name: "Action",
    color: "#FF5200",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500"
  },
  {
    name: "Drama",
    color: "#C59BFF",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500"
  },
  {
    name: "Romance",
    color: "#2E9D00",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=500"
  },
  {
    name: "Thriller",
    color: "#80B8F3",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500"
  },
  {
    name: "Western",
    color: "#A53B00",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500"
  },
  {
    name: "Horror",
    color: "#7A56FF",
    image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500"
  },
  {
    name: "Fantasy",
    color: "#FF49D8",
    image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=500"
  },
  {
    name: "Music",
    color: "#FF244B",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500"
  },
  {
    name: "Fiction",
    color: "#78DD67",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500"
  }
];

export default function Categories() {
  const navigate = useNavigate();

  const categories = useStore(
    (state) => state.categories
  );

  const setCategories = useStore(
    (state) => state.setCategories
  );

  const toggleCategory = (name) => {
    if (categories.includes(name)) {
      setCategories(
        categories.filter((item) => item !== name)
      );
    } else {
      setCategories([...categories, name]);
    }
  };

  const handleNext = () => {
    if (categories.length < 3) return;

    navigate("/dashboard");
  };

  return (
    <div className="category-page">

      <div className="category-left">

        <h2>SuperApp</h2>

        <h1>
          Choose your
          <br />
          entertainment
          <br />
          category
        </h1>

        <div className="selected-tags">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => toggleCategory(item)}
            >
              {item}
              <span>X</span>
            </button>
          ))}
        </div>

        {categories.length < 3 && (
          <div className="category-error">
            Minimum 3 category required
          </div>
        )}

      </div>

      <div className="category-grid">

        {categoriesData.map((category) => (
          <CategoryCard
            key={category.name}
            category={category}
            selected={categories.includes(
              category.name
            )}
            onClick={toggleCategory}
          />
        ))}

        <button
          className="next-btn"
          disabled={categories.length < 3}
          onClick={handleNext}
        >
          Next Page
        </button>

      </div>

    </div>
  );
}
