import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, SlidersHorizontal, Wrench, Package, Ruler, Shield, Zap } from 'lucide-react';
import { CATEGORIES, OBJECTS, getSubcategoriesByCategoryId } from '../data/mock';
import { ObjectCard } from '../components/ObjectCard';

export function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const foundCategory = CATEGORIES.find((c) => c.id === categoryId);
  const category = foundCategory ?? CATEGORIES[0];
  const subcategories = getSubcategoriesByCategoryId(category.id);
  const baseObjects = OBJECTS.filter((o) => o.categoryId === category.id);
  const Icon = category.icon;

  const availableFunctions = Array.from(new Set(baseObjects.flatMap((o) => o.functions))).sort();
  const availableMaterials = Array.from(new Set(baseObjects.flatMap((o) => o.materials))).sort();
  const availablePowerSources = Array.from(new Set(baseObjects.flatMap((o) => o.powerSource ? [o.powerSource] : []))).sort();

  const [sortBy, setSortBy] = useState<'az' | 'newest' | 'popular'>('az');
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [selectedFunctions, setSelectedFunctions] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedPowerSources, setSelectedPowerSources] = useState<string[]>([]);
  const [selectedPortability, setSelectedPortability] = useState<string[]>([]);
  const [selectedSizeClass, setSelectedSizeClass] = useState<string[]>([]);
  const [selectedExperience, setSelectedExperience] = useState<string[]>([]);
  const [selectedPriceTier, setSelectedPriceTier] = useState<string[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleArrayItem = (setArr: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    setArr(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  const clearFilters = () => {
    setSelectedSubcategories([]);
    setSelectedFunctions([]);
    setSelectedMaterials([]);
    setSelectedPowerSources([]);
    setSelectedPortability([]);
    setSelectedSizeClass([]);
    setSelectedExperience([]);
    setSelectedPriceTier([]);
  };

  const filteredObjects = useMemo(() => {
    let result = [...baseObjects];

    if (selectedSubcategories.length > 0) {
      result = result.filter(obj => obj.subcategoryId && selectedSubcategories.includes(obj.subcategoryId));
    }
    if (selectedFunctions.length > 0) {
      result = result.filter(obj => selectedFunctions.some(f => obj.functions.includes(f as any)));
    }
    if (selectedMaterials.length > 0) {
      result = result.filter(obj => selectedMaterials.some(m => obj.materials.includes(m as any)));
    }
    if (selectedPowerSources.length > 0) {
      result = result.filter(obj => obj.powerSource && selectedPowerSources.includes(obj.powerSource));
    }
    if (selectedPortability.length > 0) {
      result = result.filter(obj => selectedPortability.includes(obj.portability));
    }
    if (selectedSizeClass.length > 0) {
      result = result.filter(obj => selectedSizeClass.includes(obj.sizeClass));
    }
    if (selectedExperience.length > 0) {
      result = result.filter(obj => selectedExperience.includes(obj.experienceLevel));
    }
    if (selectedPriceTier.length > 0) {
      result = result.filter(obj => selectedPriceTier.includes(obj.priceTier));
    }

    if (sortBy === 'az') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'newest') {
      result.reverse();
    }

    return result;
  }, [baseObjects, selectedSubcategories, selectedFunctions, selectedMaterials, selectedPowerSources, selectedPortability, selectedSizeClass, selectedExperience, selectedPriceTier, sortBy]);

  const activeFilterCount = selectedSubcategories.length + selectedFunctions.length + selectedMaterials.length + 
    selectedPowerSources.length + selectedPortability.length + selectedSizeClass.length + 
    selectedExperience.length + selectedPriceTier.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      {/* Breadcrumbs */}
      <nav className="flex text-sm text-slate-500 mb-8" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2">
          <li>
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          </li>
          <li><ChevronRight className="w-4 h-4" /></li>
          <li className="text-slate-900 font-medium" aria-current="page">{category.name}</li>
        </ol>
      </nav>

      {/* Category Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-8 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 border border-blue-200">
              <Icon className="w-6 h-6" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900">{category.name}</h1>
          </div>
          <p className="text-slate-500 text-lg max-w-2xl">{category.description || `Browse all ${category.name.toLowerCase()} in our comprehensive database.`}</p>
        </div>

        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="lg:hidden flex items-center justify-center gap-2 w-full py-3 bg-white border border-slate-200 rounded-xl font-medium text-slate-700"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <AnimatePresence>
          {(isFilterOpen || typeof window !== 'undefined' && window.innerWidth >= 1024) && (
            <motion.aside
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full lg:w-72 flex-shrink-0 overflow-hidden lg:overflow-visible"
            >
              <div className="bg-white border border-slate-200 rounded-2xl p-5 lg:sticky lg:top-24">
                <div className="flex items-center justify-between font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4" /> Filters
                  </div>
                  {activeFilterCount > 0 && (
                    <button onClick={clearFilters} className="text-xs font-medium text-blue-600 hover:underline">
                      Clear all
                    </button>
                  )}
                </div>

                <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
                  {/* Sort */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                      Sort By
                    </h3>
                    <div className="space-y-2">
                      {[
                        { id: 'az', label: 'Alphabetical (A-Z)' },
                        { id: 'newest', label: 'Newest Added' },
                        { id: 'popular', label: 'Most Popular' }
                      ].map((sort) => (
                        <label key={sort.id} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="radio"
                            name="sort"
                            checked={sortBy === sort.id}
                            onChange={() => setSortBy(sort.id as any)}
                            className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500"
                          />
                          <span className="text-sm text-slate-700 group-hover:text-blue-600 transition-colors">{sort.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Subcategories */}
                  {subcategories.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Subcategory</h3>
                      <div className="space-y-2">
                        {subcategories.map((sub) => (
                          <label key={sub.id} className="flex items-center gap-3 cursor-pointer group">
                            <input
                              type="checkbox"
                              checked={selectedSubcategories.includes(sub.id)}
                              onChange={() => toggleArrayItem(setSelectedSubcategories, sub.id)}
                              className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                            />
                            <span className="text-sm text-slate-700 group-hover:text-blue-600 transition-colors">{sub.name}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Function */}
                  {availableFunctions.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                        <Wrench className="w-3.5 h-3.5" /> Function
                      </h3>
                      <div className="space-y-2">
                        {availableFunctions.map((func) => (
                          <label key={func} className="flex items-center gap-3 cursor-pointer group">
                            <input
                              type="checkbox"
                              checked={selectedFunctions.includes(func)}
                              onChange={() => toggleArrayItem(setSelectedFunctions, func)}
                              className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                            />
                            <span className="text-sm text-slate-700 group-hover:text-blue-600 transition-colors">{func}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Materials */}
                  {availableMaterials.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Material</h3>
                      <div className="space-y-2">
                        {availableMaterials.map((mat) => (
                          <label key={mat} className="flex items-center gap-3 cursor-pointer group">
                            <input
                              type="checkbox"
                              checked={selectedMaterials.includes(mat)}
                              onChange={() => toggleArrayItem(setSelectedMaterials, mat)}
                              className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                            />
                            <span className="text-sm text-slate-700 group-hover:text-blue-600 transition-colors">{mat}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Power Source */}
                  {availablePowerSources.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5" /> Power Source
                      </h3>
                      <div className="space-y-2">
                        {availablePowerSources.map((ps) => (
                          <label key={ps} className="flex items-center gap-3 cursor-pointer group">
                            <input
                              type="checkbox"
                              checked={selectedPowerSources.includes(ps)}
                              onChange={() => toggleArrayItem(setSelectedPowerSources, ps)}
                              className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                            />
                            <span className="text-sm text-slate-700 group-hover:text-blue-600 transition-colors">{ps}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Portability */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                      <Package className="w-3.5 h-3.5" /> Portability
                    </h3>
                    <div className="space-y-2">
                      {['Portable', 'Semi-portable', 'Fixed'].map((p) => (
                        <label key={p} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={selectedPortability.includes(p)}
                              onChange={() => toggleArrayItem(setSelectedPortability, p)}
                            className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                          />
                          <span className="text-sm text-slate-700 group-hover:text-blue-600 transition-colors">{p}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Size Class */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                      <Ruler className="w-3.5 h-3.5" /> Size
                    </h3>
                    <div className="space-y-2">
                      {['Small', 'Medium', 'Large'].map((s) => (
                        <label key={s} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={selectedSizeClass.includes(s)}
                              onChange={() => toggleArrayItem(setSelectedSizeClass, s)}
                            className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                          />
                          <span className="text-sm text-slate-700 group-hover:text-blue-600 transition-colors">{s}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Experience Level */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                      <Shield className="w-3.5 h-3.5" /> Experience
                    </h3>
                    <div className="space-y-2">
                      {['None', 'Basic', 'Skilled'].map((e) => (
                        <label key={e} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={selectedExperience.includes(e)}
                              onChange={() => toggleArrayItem(setSelectedExperience, e)}
                            className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                          />
                          <span className="text-sm text-slate-700 group-hover:text-blue-600 transition-colors">{e}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Tier */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Price Tier</h3>
                    <div className="space-y-2">
                      {['Low', 'Medium', 'High'].map((p) => (
                        <label key={p} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={selectedPriceTier.includes(p)}
                              onChange={() => toggleArrayItem(setSelectedPriceTier, p)}
                            className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                          />
                          <span className="text-sm text-slate-700 group-hover:text-blue-600 transition-colors">{p}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Object Grid */}
        <div className="flex-grow">
          <div className="mb-4 text-sm font-medium text-slate-500">
            Showing {filteredObjects.length} of {baseObjects.length} objects
          </div>

          {filteredObjects.length > 0 ? (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredObjects.map((obj) => (
                  <motion.div
                    key={obj.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ObjectCard object={obj} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl">
              <Icon className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No matching objects</h3>
              <p className="text-slate-500 mb-6">Try removing some filters to see more results.</p>
              <button
                onClick={clearFilters}
                className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
