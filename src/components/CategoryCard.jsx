
import {
  Code,
  ChartNoAxesCombined,
  BriefcaseBusiness,
  Palette,
  Monitor,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const iconMap = {
  Code: Code,
  ChartNoAxesCombined: ChartNoAxesCombined,
  BriefcaseBusiness: BriefcaseBusiness,
  Palette: Palette,
  Monitor: Monitor,
};

function CategoryCard({ category, resourceCount }) {
  const Icon = iconMap[category.icon] || Code;

  return (
    <Link
      to={"/explore?category=" + encodeURIComponent(category.name)}
      className="bg-surface border border-border rounded-xl p-6 hover:shadow-md transition-shadow group block"
    >
      {/* Category icon */}
      <div className="w-12 h-12 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-5">
        <Icon size={25} />
      </div>

      {/* Category information */}
      <h3 className="text-lg font-bold text-brand mb-2">
        {category.name}
      </h3>

      <p className="text-sm text-muted leading-6 mb-5">
        {category.description}
      </p>

      {/* Resource count */}
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted">
          {resourceCount} resources
        </span>

        <ArrowRight
          size={18}
          className="text-accent group-hover:translate-x-1 transition-transform"
        />
      </div>
    </Link>
  );
}

export default CategoryCard;
