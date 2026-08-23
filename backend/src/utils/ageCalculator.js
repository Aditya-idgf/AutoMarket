/**
 * Calculate age based on manufacturing year and current date
 * @param {Number} manufacturingYear 
 * @returns {Number} age in years
 */
const calculateAge = (manufacturingYear) => {
  const currentYear = new Date().getFullYear();
  return currentYear - manufacturingYear;
};

/**
 * Filter by age category
 * @param {Number} age 
 * @param {String} ageCategory - "<6 months", "<1 year", "<2 years", "<5 years", "<10 years", ">10 years"
 * @returns {Boolean}
 */
const matchesAgeCategory = (manufacturingYear, ageCategory) => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  
  const carAgeInYears = currentYear - manufacturingYear;
  const carAgeInMonths = carAgeInYears * 12 + currentMonth;

  switch (ageCategory) {
    case '<6 months':
      return carAgeInMonths < 6;
    case '<1 year':
      return carAgeInYears < 1;
    case '<2 years':
      return carAgeInYears < 2;
    case '<5 years':
      return carAgeInYears < 5;
    case '<10 years':
      return carAgeInYears < 10;
    case '>10 years':
      return carAgeInYears > 10;
    default:
      return true;
  }
};

/**
 * Convert age category to query for manufacturingYear
 * @param {String} ageCategory 
 * @returns {Object} MongoDB query object for manufacturingYear
 */
const getManufacturingYearQueryFromAge = (ageCategory) => {
  const currentYear = new Date().getFullYear();
  
  switch (ageCategory) {
    case '<6 months':
      return { $gte: currentYear - 1 }; // Rough approximation, better to use exact dates if month info is available
    case '<1 year':
      return { $gt: currentYear - 1 };
    case '<2 years':
      return { $gt: currentYear - 2 };
    case '<5 years':
      return { $gt: currentYear - 5 };
    case '<10 years':
      return { $gt: currentYear - 10 };
    case '>10 years':
      return { $lte: currentYear - 10 };
    default:
      return {};
  }
};

module.exports = {
  calculateAge,
  matchesAgeCategory,
  getManufacturingYearQueryFromAge
};
