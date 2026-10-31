/**
 * Next Step Karnataka (ಮುಂದಿನ ಹೆಜ್ಜೆ) - Pathway & Eligibility Engine
 * 
 * CORE PRINCIPLE:
 * "I have completed this. WHAT CAN I DO NEXT?"
 * 
 * Strict order of logic:
 * Qualification -> Stream / Trade / Branch -> Subjects -> Eligibility Check
 * -> Eligible Next Options -> Interests (Ranking Only) -> Careers -> Higher Studies -> Future Pathways
 * 
 * ELIGIBILITY FIRST. INTERESTS SECOND. POPULARITY LAST.
 * Never recommends a course just because it is popular.
 * Rules derived from official authorities: NMC, AICTE, KEA, DTE Karnataka, UGC, KSLU, NTA.
 */

(function(root, factory) {
  if (typeof module === 'object' && module.exports) {
    // Node.js environment
    module.exports = factory();
  } else {
    // Browser environment
    root.PathwayEngine = factory();
    root.getNextOptions = root.PathwayEngine.getNextOptions;
  }
}(typeof self !== 'undefined' ? self : this, function() {
  'use strict';

  const PathwayEngine = {
    /**
     * Main recommendation function
     * 
     * @param {string} qualification - '10th' | 'puc_1st' | 'puc_2nd' | 'puc_completed' | 'diploma' | 'iti' | 'bachelor' | 'master'
     * @param {string} stream - 'science' | 'commerce' | 'arts' | 'vocational' | 'any'
     * @param {Array<string>|Object} subjects - list of studied subjects or subjects object
     * @param {string} branchOrTrade - specific branch/trade (e.g. 'cse', 'mechanical', 'electrician', 'fitter')
     * @param {Array<string>} interests - list of interest chip IDs
     * @param {Array<Object>} [customCoursesList] - optional dataset for unit testing
     * @returns {Object} Full result payload with eligible, in-demand, future steps, ineligible, and interest advice
     */
    getNextOptions: function(qualification, stream, subjects, branchOrTrade, interests, customCoursesList) {
      const allCourses = customCoursesList || 
        (typeof AppData !== 'undefined' && AppData.courses ? AppData.courses : null) || 
        (typeof window !== 'undefined' && window.FALLBACK_DATA ? window.FALLBACK_DATA.courses : []);

      // 1. Normalize intake inputs
      const normQual = (qualification || '10th').toLowerCase().trim();
      const normStream = (stream || 'any').toLowerCase().trim();
      const normBranchOrTrade = (branchOrTrade || '').toLowerCase().trim();
      const userInterests = Array.isArray(interests) ? interests.map(i => i.toLowerCase().trim()) : [];

      // Parse subjects into a normalized Set of lowercase subject keys
      const subjectSet = new Set();
      if (Array.isArray(subjects)) {
        subjects.forEach(s => {
          if (typeof s === 'string') subjectSet.add(s.toLowerCase().trim());
        });
      } else if (subjects && typeof subjects === 'object') {
        if (Array.isArray(subjects.subjectsList)) {
          subjects.subjectsList.forEach(s => subjectSet.add(s.toLowerCase().trim()));
        }
        if (subjects.hasMaths) subjectSet.add('mathematics');
        if (subjects.hasBiology) subjectSet.add('biology');
        if (subjects.combination) {
          const comb = subjects.combination.toUpperCase();
          if (comb === 'PCMB') { subjectSet.add('physics'); subjectSet.add('chemistry'); subjectSet.add('mathematics'); subjectSet.add('biology'); }
          else if (comb === 'PCMC') { subjectSet.add('physics'); subjectSet.add('chemistry'); subjectSet.add('mathematics'); subjectSet.add('computer_science'); }
          else if (comb === 'PCME') { subjectSet.add('physics'); subjectSet.add('chemistry'); subjectSet.add('mathematics'); subjectSet.add('electronics'); }
          else if (comb === 'PCMS') { subjectSet.add('physics'); subjectSet.add('chemistry'); subjectSet.add('mathematics'); subjectSet.add('statistics'); }
          else if (comb === 'PCB') { subjectSet.add('physics'); subjectSet.add('chemistry'); subjectSet.add('biology'); }
          else if (comb === 'CEBA') { subjectSet.add('computer_science'); subjectSet.add('economics'); subjectSet.add('business_studies'); subjectSet.add('accountancy'); }
          else if (comb === 'SEBA') { subjectSet.add('statistics'); subjectSet.add('economics'); subjectSet.add('business_studies'); subjectSet.add('accountancy'); }
          else if (comb === 'EBAC') { subjectSet.add('economics'); subjectSet.add('business_studies'); subjectSet.add('accountancy'); subjectSet.add('computer_science'); }
          else if (comb === 'MEBA') { subjectSet.add('mathematics'); subjectSet.add('economics'); subjectSet.add('business_studies'); subjectSet.add('accountancy'); }
          else if (comb === 'HEPS') { subjectSet.add('history'); subjectSet.add('economics'); subjectSet.add('political_science'); subjectSet.add('sociology'); }
          else if (comb === 'HESP') { subjectSet.add('history'); subjectSet.add('economics'); subjectSet.add('sociology'); subjectSet.add('psychology'); }
          else if (comb === 'HEGE') { subjectSet.add('history'); subjectSet.add('economics'); subjectSet.add('geography'); }
          else if (comb === 'HEPK') { subjectSet.add('history'); subjectSet.add('economics'); subjectSet.add('political_science'); subjectSet.add('languages'); }
        }
      }

      const hasPhysics = subjectSet.has('physics');
      const hasChemistry = subjectSet.has('chemistry');
      const hasMaths = subjectSet.has('mathematics') || subjectSet.has('maths');
      const hasBiology = subjectSet.has('biology') || subjectSet.has('bio');

      const is10th = (normQual === '10th' || normQual === 'sslc');
      const isPUC = (normQual.startsWith('puc'));
      const isDiploma = (normQual === 'diploma');
      const isITI = (normQual === 'iti');
      const isBachelor = (normQual === 'bachelor' || normQual === 'bachelors' || normQual === 'degree');

      const eligibleList = [];
      const ineligibleList = [];
      const futureStepsList = [];

      // 2. Iterate through courses and apply official qualification and eligibility rules
      allCourses.forEach(course => {
        const check = PathwayEngine.evaluateEligibility(course, {
          qualification: normQual,
          stream: normStream,
          branchOrTrade: normBranchOrTrade,
          subjectSet,
          hasPhysics,
          hasChemistry,
          hasMaths,
          hasBiology,
          is10th,
          isPUC,
          isDiploma,
          isITI,
          isBachelor
        });

        if (check.isFutureStep) {
          futureStepsList.push({
            ...course,
            _isFutureStep: true,
            _futureExplanation: check.reason,
            _futureExplanationKn: check.reasonKn
          });
        } else if (check.eligible) {
          // Interest ranking check
          const tags = course.interestTags || [];
          const matchesInterest = userInterests.length > 0 && userInterests.some(t => tags.includes(t));
          
          eligibleList.push({
            ...course,
            _isInterestMatch: matchesInterest,
            _eligibilityReason: check.reason,
            _eligibilityReasonKn: check.reasonKn,
            _pathLine: `${course.name} → ${(course.jobsAfter && course.jobsAfter[0]) || 'Career'} → ${course.higherStudies || 'Higher Studies'}`
          });
        } else {
          ineligibleList.push({
            ...course,
            _ineligibleReason: check.reason,
            _ineligibleReasonKn: check.reasonKn,
            _missingRequirements: check.missingRequirements || [],
            _alternativeRoute: check.alternativeRoute || course.alternativeRoutes?.[0] || 'Consider open schooling or related bridge programs.'
          });
        }
      });

      // 3. Rank eligible courses:
      // Primary: Interest matches float to top
      // Secondary: Demand tag priority ('high-demand' / 'popular' -> 'emerging' -> 'none')
      eligibleList.sort((a, b) => {
        if (a._isInterestMatch && !b._isInterestMatch) return -1;
        if (!a._isInterestMatch && b._isInterestMatch) return 1;

        const tagRank = { 'high-demand': 3, 'popular': 2, 'emerging': 1, 'none': 0 };
        const rankA = tagRank[a.demandTag] || 0;
        const rankB = tagRank[b.demandTag] || 0;
        return rankB - rankA;
      });

      // 4. In demand section for student background
      const inDemand = eligibleList.filter(c => c.demandTag && c.demandTag !== 'none');

      // 5. Group eligible courses into 5 clean editorial tabs
      const grouped = {
        study: eligibleList.filter(c => (c.pathGroup === 'study' || c.category === 'study') && c.pathGroup !== 'diploma_technical'),
        diploma_technical: eligibleList.filter(c => c.pathGroup === 'diploma_technical' || (c.category === 'skill' && c.id.startsWith('diploma-')) || c.id.startsWith('lateral-be-')),
        skill: eligibleList.filter(c => (c.pathGroup === 'skill' || c.category === 'skill') && !c.id.startsWith('diploma-') && !c.id.startsWith('lateral-be-')),
        govt_defence: eligibleList.filter(c => c.pathGroup === 'govt_defence' || c.category === 'govt_defence'),
        entrepreneurship: eligibleList.filter(c => c.pathGroup === 'entrepreneurship' || c.category === 'entrepreneurship')
      };

      // 6. Interest mismatch detection
      // If student selected an interest (e.g. 'biology' or 'biotechnology') but is in Commerce/Arts,
      // generate specific helpful guidance
      const interestMismatches = [];
      if (userInterests.length > 0) {
        if (userInterests.includes('biology') && normStream === 'commerce') {
          interestMismatches.push({
            interestId: 'biology',
            interestName: 'Biology & Healthcare',
            interestNameKn: 'ಜೀವಶಾಸ್ತ್ರ & ಆರೋಗ್ಯ ಸೇವೆ',
            message: 'You selected Biology & Healthcare, but based on your Commerce subjects, medical and pure science degrees (MBBS, B.Sc Biotech, B.Sc Nursing) are not directly available. You can pursue Healthcare Management (BBA/B.Com), Hospital Administration, Pharmaceutical Sales & Marketing, or take NIOS for missing science subjects.',
            messageKn: 'ನೀವು ಜೀವಶಾಸ್ತ್ರ ಮತ್ತು ಆರೋಗ್ಯ ಸೇವೆಯನ್ನು ಆಸಕ್ತಿಯಾಗಿ ಆರಿಸಿದ್ದೀರಿ. ಆದರೆ ವಾಣಿಜ್ಯ ವಿಭಾಗದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಎಂಬಿಬಿಎಸ್ ಅಥವಾ ಬಿಎಸ್ಸಿ ಬಯೋಟೆಕ್‌ನಂತಹ ವಿಜ್ಞಾನ ಪದವಿಗಳಿಗೆ ನೇರ ಅರ್ಹತೆಯಿಲ್ಲ. ನೀವು ಹಾಸ್ಪಿಟಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್, ಹೆಲ್ತ್‌ಕೇರ್ ಅಡ್ಮಿನಿಸ್ಟ್ರೇಷನ್ ಅಥವಾ ಫಾರ್ಮಾ ಮಾರ್ಕೆಟಿಂಗ್ ಆಯ್ಕೆ ಮಾಡಬಹುದು.',
            relatedCourses: eligibleList.filter(c => c.id === 'bba-business-administration' || c.id === 'bvoc-retail-ecommerce' || c.id === 'bhm-hotel-management')
          });
        } else if (userInterests.includes('computers') && normStream === 'arts') {
          interestMismatches.push({
            interestId: 'computers',
            interestName: 'Computers & Technology',
            interestNameKn: 'ಕಂಪ್ಯೂಟರ್ & ತಂತ್ರಜ್ಞಾನ',
            message: 'You selected Computers & Technology, but B.E. Computer Science requires Physics, Chemistry and Mathematics in PU. You can explore Graphic Design & UI/UX (B.Des), Digital Media & Animation, BCA (institutions without mandatory Maths), or IT Project Management.',
            messageKn: 'ನೀವು ಕಂಪ್ಯೂಟರ್ ಆಸಕ್ತಿ ಹೊಂದಿದ್ದೀರಿ, ಆದರೆ ಬಿ.ಇ. ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್‌ಗೆ ಪಿಯುಸಿ ವಿಜ್ಞಾನ (ಗಣಿತ) ಅಗತ್ಯವಿದೆ. ನೀವು ಡಿಜಿಟಲ್ ಡಿಸೈನ್ (B.Des), ಯುಐ/ಯುಎಕ್ಸ್, ಅನಿಮೇಷನ್ ಅಥವಾ ಬಿಸಿಎ ಕೋರ್ಸ್‌ಗಳನ್ನು ಪರಿಗಣಿಸಬಹುದು.',
            relatedCourses: eligibleList.filter(c => c.id === 'b-des-design' || c.id === 'event-management-pr')
          });
        }
      }

      return {
        qualification: normQual,
        stream: normStream,
        branchOrTrade: normBranchOrTrade,
        eligibleCourses: eligibleList,
        totalEligible: eligibleList.length,
        grouped: grouped,
        inDemand: inDemand,
        futureSteps: futureStepsList,
        ineligibleCourses: ineligibleList,
        interestMismatches: interestMismatches
      };
    },

    /**
     * Internal eligibility evaluator for a single course against student profile
     */
    evaluateEligibility: function(course, student) {
      const { qualification, stream, branchOrTrade, subjectSet, hasPhysics, hasChemistry, hasMaths, hasBiology, is10th, isPUC, isDiploma, isITI, isBachelor } = student;

      // -------------------------------------------------------------
      // RULE 0: POSTGRADUATE SEPARATION
      // MBA, M.Tech, M.Com, MD/MS, UPSC Civil Services are POSTGRADUATE
      // They are NEVER immediate next options for 10th or PUC!
      // -------------------------------------------------------------
      if (course.educationLevel === 'postgraduate' || course.id.includes('postgraduate') || course.id === 'civil-services-upsc-postdegree') {
        if (!isBachelor) {
          return {
            eligible: false,
            isFutureStep: true,
            reason: `Postgraduate pathway. Available only after completing a recognized Bachelor's degree (e.g. ${stream === 'commerce' ? 'PUC Commerce → B.Com / BBA → ' : stream === 'science' ? 'PUC Science → B.E. / B.Sc → ' : 'PUC Arts → B.A. → '}${course.name}).`,
            reasonKn: `ಸ್ನಾತಕೋತ್ತರ ಹಂತ. ಮೊದಲು ಸಂಬಂಧಿತ ಪದವಿ (B.Com/BBA/BE/B.A) ಮುಗಿಸಿದ ನಂತರವೇ ಈ ಕೋರ್ಸ್‌ಗೆ ಪ್ರವೇಶ ಸಾಧ್ಯ.`
          };
        }
      }

      // -------------------------------------------------------------
      // RULE 1: AFTER 10TH (SSLC)
      // -------------------------------------------------------------
      if (is10th) {
        // Can take anything with level === 'after_10th' or 'after10' (PU combinations, Polytechnic branches, ITI trades, GTTC, etc.)
        if (course.level === 'after_10th' || course.level === 'after10') {
          // If it's a lateral entry course, not open to fresh 10th
          if (course.id.includes('lateral')) {
            return {
              eligible: false,
              isFutureStep: false,
              reason: 'Lateral entry requires completion of 2-year ITI or 3-year Diploma.',
              reasonKn: 'ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶಕ್ಕೆ ೨ ವರ್ಷದ ಐಟಿಐ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿರಬೇಕು.'
            };
          }
          return {
            eligible: true,
            isFutureStep: false,
            reason: 'Eligible directly after completing 10th Standard / SSLC.',
            reasonKn: '೧೦ನೇ ತರಗತಿ / ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ನಂತರ ನೇರವಾಗಿ ಆಯ್ಕೆ ಮಾಡಬಹುದಾದ ಅಧಿಕೃತ ಮಾರ್ಗ.'
          };
        } else {
          return {
            eligible: false,
            isFutureStep: false,
            reason: 'Requires completion of Pre-University (PUC / 12th) or equivalent technical diploma first.',
            reasonKn: 'ಈ ಕೋರ್ಸ್‌ಗೆ ಮೊದಲು ಪಿಯುಸಿ (೧೨ನೇ) ಅಥವಾ ತತ್ಸಮಾನ ಡಿಪ್ಲೊಮಾ ಪೂರ್ಣಗೊಳಿಸಿರಬೇಕು.'
          };
        }
      }

      // -------------------------------------------------------------
      // RULE 2: AFTER ITI (TRADE-SPECIFIC)
      // -------------------------------------------------------------
      if (isITI) {
        // ITI students can take:
        // 1. NAPS Apprenticeship (open to all ITI trades)
        if (course.id === 'iti-apprenticeship-naps' || course.id === 'apprenticeship-pmkvy') {
          return {
            eligible: true,
            isFutureStep: false,
            reason: 'Eligible for 1-year National Apprenticeship with monthly stipend under MSDE.',
            reasonKn: 'ಮಾಸಿಕ ಸ್ಟೈಪೆಂಡ್‌ನೊಂದಿಗೆ ೧ ವರ್ಷದ ರಾಷ್ಟ್ರೀಯ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ತರಬೇತಿಗೆ ಅರ್ಹರು.'
          };
        }

        // 2. Specific lateral entry to 2nd year Diploma (based on trade relationship):
        if (course.id === 'iti-lateral-diploma-eee') {
          if (branchOrTrade === 'electrician' || branchOrTrade.includes('electric')) {
            return {
              eligible: true,
              isFutureStep: false,
              reason: 'Eligible for direct lateral entry into 2nd year Diploma in EEE under DTE Karnataka regulations.',
              reasonKn: 'ಐಟಿಐ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ನಂತರ ಡಿಟಿಇ ನಿಯಮದಂತೆ ನೇರವಾಗಿ ಡಿಪ್ಲೊಮಾ EEE ೨ನೇ ವರ್ಷಕ್ಕೆ ಪ್ರವೇಶ.'
            };
          } else {
            return {
              eligible: false,
              isFutureStep: false,
              reason: 'Only available to 2-year ITI Electrician certificate holders.',
              reasonKn: '೨ ವರ್ಷದ ಐಟಿಐ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಪೂರ್ಣಗೊಳಿಸಿದವರಿಗೆ ಮಾತ್ರ ಲಭ್ಯ.'
            };
          }
        }

        if (course.id === 'iti-lateral-diploma-mech') {
          if (['fitter', 'turner', 'machinist'].includes(branchOrTrade)) {
            return {
              eligible: true,
              isFutureStep: false,
              reason: `Eligible for direct lateral entry into 2nd year Diploma Mechanical for ITI ${branchOrTrade.toUpperCase()} holders.`,
              reasonKn: `ಐಟಿಐ ${branchOrTrade.toUpperCase()} ಮುಗಿಸಿದವರಿಗೆ ನೇರವಾಗಿ ಡಿಪ್ಲೊಮಾ ಮೆಕ್ಯಾನಿಕಲ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ಪ್ರವೇಶ.`
            };
          } else {
            return {
              eligible: false,
              isFutureStep: false,
              reason: 'Available only to 2-year ITI Fitter, Turner, or Machinist trade certificate holders.',
              reasonKn: 'ಫಿಟ್ಟರ್, ಟರ್ನರ್ ಅಥವಾ ಮಷಿನಿಸ್ಟ್ ಐಟಿಐ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾತ್ರ ಲಭ್ಯ.'
            };
          }
        }

        // ITI does NOT give direct entry to any B.E. engineering degree!
        if (course.id.startsWith('be-') || course.id.startsWith('lateral-be-')) {
          return {
            eligible: false,
            isFutureStep: true,
            reason: 'ITI does not give direct entry to an engineering degree. Progression route: ITI (2 yrs) → Lateral Diploma (2 yrs) → DCET → B.E. (3 yrs).',
            reasonKn: 'ಐಟಿಐ ನಂತರ ನೇರವಾಗಿ ಇಂಜಿನಿಯರಿಂಗ್ ಡಿಗ್ರಿ ಮಾಡಲು ಬರುವುದಿಲ್ಲ. ಸರಿಯಾದ ಹಂತ: ಐಟಿಐ → ಲ್ಯಾಟರಲ್ ಡಿಪ್ಲೊಮಾ → ಡಿಸಿಇಟಿ → ಬಿ.ಇ.'
          };
        }

        // Open uniformed defence / police jobs with 10th + ITI
        if (course.id === 'karnataka-police-constable' || course.id === 'defence-nda-army') {
          return {
            eligible: true,
            isFutureStep: false,
            reason: 'Eligible for recruitment based on 10th + ITI recognized technical certificate.',
            reasonKn: '೧೦ನೇ + ಐಟಿಐ ತಾಂತ್ರಿಕ ಪ್ರಮಾಣಪತ್ರದ ಆಧಾರದಲ್ಲಿ ನೇಮಕಾತಿಗೆ ಅರ್ಹರು.'
          };
        }

        return {
          eligible: false,
          isFutureStep: false,
          reason: 'Not directly accessible from ITI. Progress via Polytechnic Lateral Entry or Apprenticeship.',
          reasonKn: 'ಐಟಿಐ ನಂತರ ನೇರವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ಪಾಲಿಟೆಕ್ನಿಕ್ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶದ ಮೂಲಕ ಮುಂದುವರಿಯಿರಿ.'
        };
      }

      // -------------------------------------------------------------
      // RULE 3: AFTER DIPLOMA (BRANCH-SPECIFIC)
      // -------------------------------------------------------------
      if (isDiploma) {
        // Lateral entry to B.E. via DCET
        if (course.id === 'lateral-be-cse-ise') {
          if (branchOrTrade === 'cse' || branchOrTrade === 'ise' || branchOrTrade.includes('computer')) {
            return {
              eligible: true,
              isFutureStep: false,
              reason: 'Eligible for direct entry to 2nd year B.E. Computer Science / Info Science via DCET.',
              reasonKn: 'ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿ.ಇ. ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶ.'
            };
          } else {
            return {
              eligible: false,
              isFutureStep: false,
              reason: 'DCET Computer Science quota is reserved for Diploma CSE / ISE branch holders.',
              reasonKn: 'ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ / ಐಎಸ್ಇ ಡಿಪ್ಲೊಮಾ ಹೊಂದಿದವರಿಗೆ ಮಾತ್ರ ಡಿಸಿಇಟಿ ಸಿಎಸ್‌ಇ ಸೀಟು ಮೀಸಲು.'
            };
          }
        }

        if (course.id === 'lateral-be-mechanical') {
          if (['mechanical', 'automobile', 'mechatronics'].includes(branchOrTrade)) {
            return {
              eligible: true,
              isFutureStep: false,
              reason: `Eligible for direct entry to 2nd year B.E. Mechanical via DCET for Diploma in ${branchOrTrade.toUpperCase()}.`,
              reasonKn: `ಡಿಪ್ಲೊಮಾ ${branchOrTrade.toUpperCase()} ಮುಗಿಸಿದವರಿಗೆ ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿ.ಇ. ಮೆಕ್ಯಾನಿಕಲ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ಪ್ರವೇಶ.`
            };
          } else {
            return {
              eligible: false,
              isFutureStep: false,
              reason: 'Reserved for Diploma Mechanical, Automobile, or Mechatronics holders.',
              reasonKn: 'ಮೆಕ್ಯಾನಿಕಲ್ ಅಥವಾ ಆಟೋಮೊಬೈಲ್ ಡಿಪ್ಲೊಮಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾತ್ರ ಲಭ್ಯ.'
            };
          }
        }

        if (course.id === 'lateral-be-civil') {
          if (['civil', 'architecture'].includes(branchOrTrade)) {
            return {
              eligible: true,
              isFutureStep: false,
              reason: 'Eligible for direct entry to 2nd year B.E. Civil Engineering via DCET.',
              reasonKn: 'ಸಿವಿಲ್ ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿದವರಿಗೆ ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿ.ಇ. ಸಿವಿಲ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ನೇರ ಪ್ರವೇಶ.'
            };
          } else {
            return {
              eligible: false,
              isFutureStep: false,
              reason: 'Reserved for Diploma in Civil Engineering or Architecture Assistantship.',
              reasonKn: 'ಸಿವಿಲ್ ಡಿಪ್ಲೊಮಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾತ್ರ ಲಭ್ಯ.'
            };
          }
        }

        // Open government/police routes for diploma holders
        if (course.id === 'karnataka-police-constable' || course.id === 'ssc-chsl-gov-jobs') {
          return {
            eligible: true,
            isFutureStep: false,
            reason: 'Recognized 3-year diploma is equivalent to 10+2 for state and central recruitment.',
            reasonKn: '೩ ವರ್ಷದ ಡಿಪ್ಲೊಮಾವನ್ನು ನೇಮಕಾತಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ಪಿಯುಸಿಗೆ ತತ್ಸಮಾನವಾಗಿ ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ.'
          };
        }

        // Medical or pure arts courses are NOT open to engineering diploma holders
        if (course.requiresBiology || course.id === 'mbbs-medicine' || course.id === 'bds-dental') {
          return {
            eligible: false,
            isFutureStep: false,
            reason: 'Medical degrees require 10+2 Pre-University with Physics, Chemistry and Biology (NMC regulations).',
            reasonKn: 'ವೈದ್ಯಕೀಯ ಕೋರ್ಸ್‌ಗಳಿಗೆ ಪಿಯುಸಿಯಲ್ಲಿ ಜೀವಶಾಸ್ತ್ರ (PCB) ಕಡ್ಡಾಯ.'
          };
        }

        return {
          eligible: false,
          isFutureStep: false,
          reason: 'Not a direct progression for this diploma branch. Check DCET lateral entry for your engineering stream.',
          reasonKn: 'ನಿಮ್ಮ ಡಿಪ್ಲೊಮಾ ವಿಭಾಗಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶದ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.'
        };
      }

      // -------------------------------------------------------------
      // RULE 4: AFTER BACHELOR'S DEGREE
      // -------------------------------------------------------------
      if (isBachelor) {
        if (course.educationLevel === 'postgraduate' || course.id === 'civil-services-upsc-postdegree') {
          // Check specific degree match:
          if (course.id === 'mtech-postgraduate' && branchOrTrade !== 'engineering') {
            return {
              eligible: false,
              isFutureStep: false,
              reason: 'M.Tech requires a recognized B.E. / B.Tech degree.',
              reasonKn: 'ಎಂ.ಟೆಕ್ ಪ್ರವೇಶಕ್ಕೆ ಬಿ.ಇ. / ಬಿ.ಟೆಕ್ ಪದವಿ ಕಡ್ಡಾಯ.'
            };
          }
          if (course.id === 'mcom-postgraduate' && branchOrTrade !== 'commerce') {
            return {
              eligible: false,
              isFutureStep: false,
              reason: 'M.Com requires B.Com, BBA, or related commerce undergraduate degree.',
              reasonKn: 'ಎಂ.ಕಾಂ ಪ್ರವೇಶಕ್ಕೆ ಬಿಕಾಂ ಅಥವಾ ಬಿಬಿಎ ಪದವಿ ಕಡ್ಡಾಯ.'
            };
          }
          return {
            eligible: true,
            isFutureStep: false,
            reason: `Eligible as an immediate postgraduate advancement after completing your Bachelor's degree.`,
            reasonKn: `ಪದವಿ ಪೂರ್ಣಗೊಳಿಸಿರುವುದರಿಂದ ಉನ್ನತ ಸ್ನಾತಕೋತ್ತರ ಅಧ್ಯಯನಕ್ಕೆ ನೀವು ಅರ್ಹರು.`
          };
        }

        // Can also appear for graduate government exams
        if (course.category === 'govt_defence') {
          return {
            eligible: true,
            isFutureStep: false,
            reason: 'Eligible for graduate-level government recruitment exams.',
            reasonKn: 'ಪದವೀಧರ ಸರ್ಕಾರಿ ನೇಮಕಾತಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ಅರ್ಹರು.'
          };
        }

        return {
          eligible: false,
          isFutureStep: false,
          reason: 'Undergraduate pathway. You have already completed a Bachelor\'s degree; explore postgraduate and career options.',
          reasonKn: 'ನೀವು ಈಗಾಗಲೇ ಪದವಿ ಪೂರ್ಣಗೊಳಿಸಿರುವುದರಿಂದ ಸ್ನಾತಕೋತ್ತರ ಅಥವಾ ಉದ್ಯೋಗ ಮಾರ್ಗಗಳನ್ನು ನೋಡಿ.'
        };
      }

      // -------------------------------------------------------------
      // RULE 5: AFTER PUC / 12TH (STREAM & SUBJECT-BASED ELIGIBILITY)
      // -------------------------------------------------------------
      if (isPUC) {
        const allowedStreams = course.allowedStreams || ['science', 'commerce', 'arts'];

        // 5A. Commerce Stream Check
        if (stream === 'commerce') {
          // Strictly forbidden for Commerce students directly:
          // Engineering (BE/BTech), Medical (MBBS, BDS, BAMS, BHMS), Nursing, B.Pharm, BSc Agriculture, BSc Biotech/Microbio
          if (course.requiresBiology || course.requiresMaths && !course.allowedStreams.includes('commerce') || 
              course.id.startsWith('be-') || course.id === 'mbbs-medicine' || course.id === 'bds-dental' || 
              course.id === 'bams-ayurveda' || course.id === 'bhms-homeopathy' || course.id === 'bsc-nursing' || 
              course.id === 'bsc-agriculture' || course.id === 'bvsc-veterinary' || course.id === 'b-pharm' || 
              course.id === 'bpt-physiotherapy' || course.id === 'bsc-allied-health' || course.id === 'bsc-biotechnology' || 
              course.id === 'bsc-microbiology' || course.id === 'bsc-pure-science-iisc') {
            return {
              eligible: false,
              isFutureStep: false,
              reason: '❌ Not available through PU Commerce. Direct entry requires Physics, Chemistry and Mathematics/Biology under AICTE/NMC rules.',
              reasonKn: '❌ ಪಿಯುಸಿ ವಾಣಿಜ್ಯ ವಿಭಾಗಕ್ಕೆ ನೇರ ಅರ್ಹತೆಯಿಲ್ಲ. AICTE/NMC ನಿಯಮಗಳ ಪ್ರಕಾರ ಭೌತ, ರಸಾಯನ ಮತ್ತು ಗಣಿತ/ಜೀವಶಾಸ್ತ್ರ ಕಡ್ಡಾಯ.',
              missingRequirements: ['physics', 'chemistry', 'biology_or_maths'],
              alternativeRoute: 'If your goal is science/engineering, register for missing subjects via NIOS (National Institute of Open Schooling) or switch through 3-year Polytechnic Diploma.'
            };
          }

          // Allowed courses for Commerce:
          if (allowedStreams.includes('commerce') || allowedStreams.includes('all')) {
            return {
              eligible: true,
              isFutureStep: false,
              reason: 'Eligible based on your Pre-University Commerce background.',
              reasonKn: 'ನಿಮ್ಮ ಪಿಯುಸಿ ವಾಣಿಜ್ಯ ವಿಭಾಗದ (Commerce) ಆಧಾರದಲ್ಲಿ ನೀವು ಅರ್ಹರಾಗಿದ್ದೀರಿ.'
            };
          }

          return {
            eligible: false,
            isFutureStep: false,
            reason: 'Not open to Commerce stream candidates.',
            reasonKn: 'ವಾಣಿಜ್ಯ ವಿಭಾಗದ ಅಭ್ಯರ್ಥಿಗಳಿಗೆ ಈ ಕೋರ್ಸ್ ಲಭ್ಯವಿಲ್ಲ.'
          };
        }

        // 5B. Arts / Humanities Stream Check
        if (stream === 'arts') {
          // Strictly forbidden for Arts students directly:
          if (course.requiresBiology || course.requiresMaths || course.id.startsWith('be-') || 
              course.id === 'mbbs-medicine' || course.id === 'bds-dental' || course.id === 'bams-ayurveda' || 
              course.id === 'bhms-homeopathy' || course.id === 'bsc-nursing' || course.id === 'bsc-agriculture' || 
              course.id === 'bvsc-veterinary' || course.id === 'b-pharm' || course.id === 'bsc-biotechnology' || 
              course.id === 'bsc-microbiology' || course.id === 'bsc-pure-science-iisc') {
            return {
              eligible: false,
              isFutureStep: false,
              reason: '❌ Not available through PU Arts. Science laboratory subjects (Physics, Chemistry, Biology/Maths) are mandatory under state university and council regulations.',
              reasonKn: '❌ ಕಲಾ ವಿಭಾಗದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ನೇರ ಅರ್ಹತೆಯಿಲ್ಲ. ಕೌನ್ಸಿಲ್ ನಿಯಮಗಳ ಪ್ರಕಾರ ವಿಜ್ಞಾನ ಪ್ರಾಯೋಗಿಕ ವಿಷಯಗಳು ಕಡ್ಡಾಯ.',
              missingRequirements: ['physics', 'chemistry', 'biology_or_maths'],
              alternativeRoute: 'Consider multidisciplinary undergraduate programs under NEP 2020 or NIOS bridge certifications.'
            };
          }

          if (allowedStreams.includes('arts') || allowedStreams.includes('all')) {
            return {
              eligible: true,
              isFutureStep: false,
              reason: 'Eligible based on your Pre-University Arts / Humanities background.',
              reasonKn: 'ನಿಮ್ಮ ಪಿಯುಸಿ ಕಲಾ ವಿಭಾಗದ (Arts) ಆಧಾರದಲ್ಲಿ ನೀವು ಅರ್ಹರಾಗಿದ್ದೀರಿ.'
            };
          }

          return {
            eligible: false,
            isFutureStep: false,
            reason: 'Not open to Arts stream candidates.',
            reasonKn: 'ಕಲಾ ವಿಭಾಗದ ಅಭ್ಯರ್ಥಿಗಳಿಗೆ ಲಭ್ಯವಿಲ್ಲ.'
          };
        }

        // 5C. Science Stream Check (Strict Subject Verification)
        if (stream === 'science') {
          // Rule: Engineering & Architecture need Mathematics
          if (course.requiresMaths && !hasMaths) {
            return {
              eligible: false,
              isFutureStep: false,
              reason: '❌ Engineering & Technology degrees require Mathematics in PU. Not eligible without Mathematics.',
              reasonKn: '❌ ಇಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ಆರ್ಕಿಟೆಕ್ಚರ್ ಪದವಿಗಳಿಗೆ ಪಿಯುಸಿಯಲ್ಲಿ ಗಣಿತ (Mathematics) ಕಡ್ಡಾಯ.',
              missingRequirements: ['mathematics'],
              alternativeRoute: 'You are eligible for Medical, Dental, AYUSH, Nursing, Pharmacy (PCB route), and Life Sciences. Or take Maths via NIOS.'
            };
          }

          // Rule: Medical, Dental, AYUSH, Nursing, Veterinary, Agriculture, Biotech need Biology
          if (course.requiresBiology && !hasBiology) {
            return {
              eligible: false,
              isFutureStep: false,
              reason: '❌ Medicine and Life Science degrees require Biology in PU under NMC / KEA regulations. Not eligible without Biology.',
              reasonKn: '❌ ವೈದ್ಯಕೀಯ, ನರ್ಸಿಂಗ್ ಮತ್ತು ಕೃಷಿ ಪದವಿಗಳಿಗೆ ಪಿಯುಸಿಯಲ್ಲಿ ಜೀವಶಾಸ್ತ್ರ (Biology) ಕಡ್ಡಾಯ.',
              missingRequirements: ['biology'],
              alternativeRoute: 'You are eligible for all Engineering branches (B.E./B.Tech), Architecture, IISc Pure Science, Data Science, and B.Pharm (PCM route).'
            };
          }

          // Rule: B.Pharm accepts either PCM or PCB
          if (course.id === 'b-pharm') {
            if (hasMaths || hasBiology) {
              return {
                eligible: true,
                isFutureStep: false,
                reason: `Eligible under Pharmacy Council of India (PCI) regulations with ${hasBiology ? 'Biology' : 'Mathematics'}.`,
                reasonKn: `ಪಿಸಿಐ ನಿಯಮಗಳ ಪ್ರಕಾರ ನೀವು ಓದಿದ ವಿಷಯದ ಆಧಾರದಲ್ಲಿ ಬಿ.ಫಾರ್ಮ್‌ಗೆ ಅರ್ಹರು.`
              };
            } else {
              return {
                eligible: false,
                isFutureStep: false,
                reason: 'Requires Physics, Chemistry and either Biology or Mathematics.',
                reasonKn: 'ಭೌತ, ರಸಾಯನ ಹಾಗೂ ಜೀವಶಾಸ್ತ್ರ ಅಥವಾ ಗಣಿತ ಕಡ್ಡಾಯ.'
              };
            }
          }

          // General science course matching
          if (allowedStreams.includes('science') || allowedStreams.includes('all')) {
            let reasonStr = 'Eligible based on your Pre-University Science background.';
            let reasonStrKn = 'ಪಿಯುಸಿ ವಿಜ್ಞಾನ ವಿಷಯಗಳ ಆಧಾರದಲ್ಲಿ ನೀವು ಅರ್ಹರು.';
            if (hasMaths && hasBiology) {
              reasonStr = 'Eligible because you studied PCMB (Physics, Chemistry, Maths, Biology) in PU.';
              reasonStrKn = 'ಪಿಯುಸಿಯಲ್ಲಿ ಪಿಸಿಎಂಬಿ (ಭೌತ, ರಸಾಯನ, ಗಣಿತ, ಜೀವಶಾಸ್ತ್ರ) ಓದಿರುವುದರಿಂದ ನೀವು ಅರ್ಹರು.';
            } else if (hasMaths) {
              reasonStr = 'Eligible because you studied Science with Mathematics in PU.';
              reasonStrKn = 'ಪಿಯುಸಿಯಲ್ಲಿ ಗಣಿತದೊಂದಿಗೆ ವಿಜ್ಞಾನ (PCM) ಓದಿರುವುದರಿಂದ ನೀವು ಅರ್ಹರು.';
            } else if (hasBiology) {
              reasonStr = 'Eligible because you studied Science with Biology in PU.';
              reasonStrKn = 'ಪಿಯುಸಿಯಲ್ಲಿ ಜೀವಶಾಸ್ತ್ರದೊಂದಿಗೆ ವಿಜ್ಞಾನ (PCB) ಓದಿರುವುದರಿಂದ ನೀವು ಅರ್ಹರು.';
            }

            return {
              eligible: true,
              isFutureStep: false,
              reason: reasonStr,
              reasonKn: reasonStrKn
            };
          }

          return {
            eligible: false,
            isFutureStep: false,
            reason: 'Not open for this combination.',
            reasonKn: 'ಈ ಸಂಯೋಜನೆಗೆ ಲಭ್ಯವಿಲ್ಲ.'
          };
        }
      }

      // Default fallback
      return {
        eligible: false,
        isFutureStep: false,
        reason: 'Eligibility requirements not satisfied.',
        reasonKn: 'ಅರ್ಹತಾ ನಿಯಮಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.'
      };
    },

    /**
     * Generate visual pathway tree nodes for the visual tree component
     */
    getVisualTreeData: function(studentProfile) {
      const activeQual = studentProfile?.qualification || '10th';
      const activeStream = studentProfile?.stream || 'science';

      return {
        id: 'root-10th',
        title: 'Class 10 / SSLC',
        titleKn: '೧೦ನೇ ತರಗತಿ / ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ',
        isActive: true,
        children: [
          {
            id: 'branch-puc',
            title: 'Pre-University (PUC / 11th-12th)',
            titleKn: 'ಪದವಿ ಪೂರ್ವ ಶಿಕ್ಷಣ (PUC)',
            isActive: activeQual.startsWith('puc') || activeQual === 'bachelor',
            children: [
              {
                id: 'stream-science',
                title: 'PU Science (PCMB / PCMC / PCB)',
                titleKn: 'ಪಿಯು ವಿಜ್ಞಾನ (Science)',
                isActive: (activeQual.startsWith('puc') && activeStream === 'science'),
                paths: [
                  { name: 'Engineering & Tech (B.E./B.Tech)', nameKn: 'ಇಂಜಿನಿಯರಿಂಗ್ (B.E./B.Tech)', sub: 'Requires PCM', subKn: 'ಪಿಸಿಎಂ ಕಡ್ಡಾಯ' },
                  { name: 'Medicine & Healthcare (MBBS/BDS/BAMS/Nursing)', nameKn: 'ವೈದ್ಯಕೀಯ & ಆರೋಗ್ಯ (MBBS/BDS)', sub: 'Requires PCB', subKn: 'ಪಿಸಿಬಿ ಕಡ್ಡಾಯ' },
                  { name: 'Pure Science & Research (IISc / B.Sc)', nameKn: 'ಶುದ್ಧ ವಿಜ್ಞಾನ & ಸಂಶೋಧನೆ (IISc/B.Sc)' }
                ],
                future: 'M.Tech / MS / MD / MS / Ph.D / R&D Scientist'
              },
              {
                id: 'stream-commerce',
                title: 'PU Commerce (CEBA / SEBA / MEBA)',
                titleKn: 'ಪಿಯು ವಾಣಿಜ್ಯ (Commerce)',
                isActive: (activeQual.startsWith('puc') && activeStream === 'commerce'),
                paths: [
                  { name: 'B.Com & Specializations (Taxation, ACCA)', nameKn: 'ಬಿಕಾಂ & ಸ್ಪೆಷಲೈಸೇಶನ್ಸ್' },
                  { name: 'BBA Business Administration', nameKn: 'ಬಿಬಿಎ ವ್ಯವಹಾರ ಆಡಳಿತ' },
                  { name: 'CA / CS / CMA Professional Careers', nameKn: 'ಸಿಎ / ಸಿಎಸ್ / ಸಿಎಂಎ' },
                  { name: 'BCA / Corporate Law (B.Com LL.B)', nameKn: 'ಬಿಸಿಎ / ಕಾನೂನು (B.Com LL.B)' }
                ],
                future: 'MBA / M.Com / Chartered Accountant / CFO'
              },
              {
                id: 'stream-arts',
                title: 'PU Arts / Humanities (HEPS / HESP / HEGE)',
                titleKn: 'ಪಿಯು ಕಲಾ ವಿಭಾಗ (Arts)',
                isActive: (activeQual.startsWith('puc') && activeStream === 'arts'),
                paths: [
                  { name: 'B.A. Liberal Arts, Psychology, Journalism', nameKn: 'ಬಿ.ಎ. ಸೈಕಾಲಜಿ, ಪತ್ರಿಕೋದ್ಯಮ' },
                  { name: 'Integrated Law (5-Year B.A. LL.B)', nameKn: 'ಕಾನೂನು (೫ ವರ್ಷದ B.A. LL.B)' },
                  { name: 'Design (B.Des) & Fine Arts (BFA)', nameKn: 'ಡಿಸೈನ್ (B.Des) & ಫೈನ್ ಆರ್ಟ್ಸ್' },
                  { name: 'Civil Services / KAS Preparation', nameKn: 'ಸಿವಿಲ್ ಸರ್ವಿಸಸ್ / ಕೆಎಎಸ್' }
                ],
                future: 'M.A. / LL.M / UPSC IAS / Public Policy Director'
              }
            ]
          },
          {
            id: 'branch-diploma',
            title: 'Polytechnic 3-Year Diploma (DTE Karnataka)',
            titleKn: 'ಪಾಲಿಟೆಕ್ನಿಕ್ ೩ ವರ್ಷದ ಡಿಪ್ಲೊಮಾ',
            isActive: activeQual === 'diploma',
            branches: [
              'CSE', 'ISE', 'Mechanical', 'Civil', 'EEE', 'ECE', 'Automobile', 'Commercial Practice', 'Agriculture'
            ],
            progression: [
              { title: 'Lateral Entry to 2nd Year B.E. via DCET', titleKn: 'ಡಿಸಿಇಟಿ ಮೂಲಕ ಬಿ.ಇ. ೨ನೇ ವರ್ಷಕ್ಕೆ ಪ್ರವೇಶ' },
              { title: 'Junior Engineer (JE) Recruitment in PWD, KPTCL, BMTC', titleKn: 'ಪಿಡಬ್ಲ್ಯೂಡಿ, ಕೆಪಿಟಿಸಿಎಲ್ ಜೂನಿಯರ್ ಇಂಜಿನಿಯರ್' }
            ],
            future: 'Senior Engineer / M.Tech / Project Director'
          },
          {
            id: 'branch-iti',
            title: 'ITI Skilled Trades (NCVT / DGT)',
            titleKn: 'ಐಟಿಐ ಕೌಶಲ್ಯ ಟ್ರೇಡ್‌ಗಳು',
            isActive: activeQual === 'iti',
            branches: [
              'Electrician', 'Fitter', 'Welder', 'COPA', 'Electronics Mechanic', 'Machinist', 'Turner'
            ],
            progression: [
              { title: 'Lateral Entry to 2nd Year Polytechnic Diploma', titleKn: 'ಪಾಲಿಟೆಕ್ನಿಕ್ ೨ನೇ ವರ್ಷಕ್ಕೆ ಲ್ಯಾಟರಲ್ ಪ್ರವೇಶ' },
              { title: 'National Apprenticeship Certificate (NAPS in HAL/Railways)', titleKn: 'ರಾಷ್ಟ್ರೀಯ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ (NAPS)' },
              { title: 'Skilled Technician / Self-Employment / CITS Instructor', titleKn: 'ಕಾಯಂ ತಂತ್ರಜ್ಞ / ಐಟಿಐ ಬೋಧಕ' }
            ],
            future: 'Technician → Diploma Engineer → B.E. Degree'
          },
          {
            id: 'branch-vocational',
            title: 'Vocational, GTTC & Paramedical Diplomas',
            titleKn: 'ವೃತ್ತಿಪರ, ಜಿಟಿಟಿಸಿ ಮತ್ತು ಪ್ಯಾರಾಮೆಡಿಕಲ್',
            isActive: false,
            branches: [
              'GTTC Precision Tool & Die', 'DMLT Medical Lab Tech', 'X-Ray & Imaging', 'Dialysis Tech', 'PMKVY'
            ],
            progression: [
              { title: 'Hospital Diagnostic Technologist', titleKn: 'ಆಸ್ಪತ್ರೆ ಡಯಾಗ್ನೋಸ್ಟಿಕ್ ಟೆಕ್ನಿಷಿಯನ್' },
              { title: 'Precision CNC Toolmaker in Aerospace & Automotive', titleKn: 'ಏರೋಸ್ಪೇಸ್ ಪ್ರಿಸಿಷನ್ ಟೂಲ್ ಮೇಕರ್' }
            ]
          }
        ]
      };
    }
  };

  return PathwayEngine;
}));
