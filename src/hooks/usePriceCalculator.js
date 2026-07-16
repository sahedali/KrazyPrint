import { useMemo } from 'react';

const PRICING = {
  printType:  { 'Black & White': 2, Color: 10 },
  paperType:  { Bond: 0, Matte: 2, Glossy: 3 },
  paperSize:  { A5: 0.8, A4: 1.0, Letter: 1.0, Legal: 1.2, A3: 1.5, Custom: 1.3 },
  printSide:  { 'Single-side': 1.0, 'Double-side': 0.9 },
  binding:    { None: 0, Spiral: 50, 'Hard Binding': 150 },
  finishing:  { Cutting: 20, Stapling: 10 },
  laminationPerPage: 20,
};

const gsmSurcharge = (gsm) => {
  if (gsm > 180) return 3;
  if (gsm > 120) return 1;
  return 0;
};

/**
 * usePriceCalculator — calculates price in real time from print settings
 * @param {Object} settings - all print configuration values
 * @returns {Object} { total, breakdown }
 */
export function usePriceCalculator(settings) {
  return useMemo(() => {
    const {
      pages       = 1,
      printType   = 'Black & White',
      paperType   = 'Bond',
      paperSize   = 'A4',
      gsm         = 80,
      printSide   = 'Single-side',
      copies      = 1,
      binding     = 'None',
      lamination  = false,
      finishing   = [],
    } = settings || {};

    const totalPages = (parseInt(pages) || 1) * (parseInt(copies) || 1);

    const basePrint      = PRICING.printType[printType]  || 2;
    const paperSurcharge = PRICING.paperType[paperType]  || 0;
    const gsmExtra       = gsmSurcharge(parseInt(gsm) || 80);
    const sizeMultiplier = PRICING.paperSize[paperSize]  || 1.0;
    const sideMultiplier = PRICING.printSide[printSide]  || 1.0;

    const costPerPage = (basePrint + paperSurcharge + gsmExtra) * sizeMultiplier;
    const pageCost    = parseFloat((costPerPage * totalPages * sideMultiplier).toFixed(2));

    const laminationCost = lamination
      ? parseFloat((PRICING.laminationPerPage * totalPages).toFixed(2))
      : 0;

    const bindingCost = parseFloat(
      ((PRICING.binding[binding] || 0) * (parseInt(copies) || 1)).toFixed(2)
    );

    const finishingList = Array.isArray(finishing) ? finishing : [];
    const finishingCost = parseFloat(
      finishingList.reduce((acc, f) => acc + (PRICING.finishing[f] || 0), 0).toFixed(2)
    );

    const total = parseFloat((pageCost + laminationCost + bindingCost + finishingCost).toFixed(2));

    return {
      total,
      breakdown: { pageCost, laminationCost, bindingCost, finishingCost },
    };
  }, [settings]);
}
