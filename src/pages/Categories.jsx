import { categories } from "../data/categories";
import { resources } from "../data/resources";
import CategoryCard from "../components/CategoryCard";

function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      {/* Page heading */}
      <div className="max-w-2xl mb-12">
        <h1 className="text-3xl font-bold text-brand mb-3">
          Learning Categories
        </h1>

        <p className="text-muted leading-6">
          Explore different learning areas and find resources that help you
          build practical knowledge and skills.
        </p>
      </div>

      {/* Categories grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(function (category) {
          const count = resources.filter(function (resource) {
            return resource.category === category.name;
          }).length;

          return (
            <CategoryCard
              key={category.id}
              category={category}
              resourceCount={count}
            />
          );
        })}
      </div>

      {/* Bottom information section */}
      <div className="mt-14 bg-accent/10 border border-border rounded-xl p-8">
        <h2 className="text-2xl font-bold text-brand mb-3">
          Keep Exploring
        </h2>

        <p className="text-muted leading-6">
          Every category provides an opportunity to learn something new.
          Select a category above to explore its available resources.
        </p>
      </div>

    </section>
  );
}

export default Categories;