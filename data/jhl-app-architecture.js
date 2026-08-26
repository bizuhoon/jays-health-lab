// Jay's Health Lab — app architecture source of truth.
// Shared by landing copy, exercise library, GIF studio, and future guide systems.

const JHL_EXERCISE_LIBRARY_PURPOSES = [
  { id:"push", label:"Push", description:"가슴·어깨·삼두 중심의 밀기 패턴." },
  { id:"pull", label:"Pull", description:"등·후면어깨·이두 중심의 당기기 패턴." },
  { id:"legs", label:"Legs", description:"하체·엉덩이·무릎/고관절 패턴." },
  { id:"down", label:"Down", description:"하체·어깨 중심의 다운/하부 포커스(기존 카탈로그 매핑)." },
  { id:"core", label:"Core", description:"코어 안정화, 굴곡, 회전, 항회전." },
  { id:"full_body", label:"Full Body", description:"전신 협응과 체력용 복합 패턴." },
  { id:"cardio", label:"Cardio", description:"심폐, 하이브리드, 컨디셔닝 계열." },
  { id:"mobility", label:"Mobility", description:"관절 가동성, 호흡, 회복과 움직임 준비." }
];

/** Member-facing primary purpose chips (N10 simple first view). */
const JHL_LIBRARY_PURPOSE_CHIPS = [
  { id:"all", label:"전체" },
  { id:"pull", label:"Pull" },
  { id:"push", label:"Push" },
  { id:"legs", label:"Lower · 하체" },
  { id:"shoulders_arms", label:"Shoulders · Arms" },
  { id:"core", label:"Core" },
  { id:"mobility", label:"Mobility" }
];

/** Training types — HYROX/CrossFit live here as types, not purpose chips. */
const JHL_LIBRARY_TYPE_CHIPS = [
  { id:"all", label:"유형 전체" },
  { id:"bodybuilding", label:"보디빌딩" },
  { id:"correction_rehab", label:"교정/재활" },
  { id:"compound_superset", label:"컴파운드·슈퍼세트" },
  { id:"calisthenics_home", label:"맨몸/홈트" },
  { id:"circuit_hiit", label:"서킷/HIIT" },
  { id:"hyrox", label:"HYROX" },
  { id:"crossfit", label:"CrossFit" }
];

/** Advanced format chips kept for legacy; mobility is also a purpose. */
const JHL_LIBRARY_FORMAT_CHIPS = [
  { id:"gif_ready", label:"실물 GIF만" }
];

const JHL_LIBRARY_EQUIPMENT_CHIPS = [
  { id:"all", label:"기구 전체" },
  { id:"머신", label:"머신" },
  { id:"케이블", label:"케이블" },
  { id:"덤벨", label:"덤벨" },
  { id:"바벨", label:"바벨" },
  { id:"맨몸", label:"맨몸" },
  { id:"밴드", label:"밴드" },
  { id:"케틀벨", label:"케틀벨" },
  { id:"에르그", label:"에르그/기타" }
];

const JHL_EXERCISE_LIBRARY_TYPES = [
  { id:"bodybuilding", label:"보디빌딩", en:"Bodybuilding" },
  { id:"correction_rehab", label:"교정/재활", en:"Correction & Rehab" },
  { id:"compound_superset", label:"컴파운드·슈퍼세트", en:"Compound & Superset" },
  { id:"calisthenics_home", label:"맨몸/홈트", en:"Calisthenics & Home Workout" },
  { id:"circuit_hiit", label:"서킷/HIIT", en:"Circuit & HIIT" },
  { id:"hyrox", label:"하이록스", en:"Hyrox" },
  { id:"crossfit", label:"크로스핏", en:"CrossFit" }
];

const JHL_EXERCISE_LIBRARY_FILTERS = [
  { id:"all", label:"전체", match:"all" },
  { id:"pull", label:"Pull", match:"special" },
  { id:"push", label:"Push", match:"special" },
  { id:"hyrox", label:"하이록스", match:"special" },
  { id:"crossfit", label:"크로스핏", match:"special" },
  { id:"legs", label:"하체", match:"category", category:"하체" },
  { id:"chest", label:"가슴", match:"category", category:"가슴" },
  { id:"back", label:"등", match:"category", category:"등" },
  { id:"shoulders", label:"어깨", match:"category", category:"어깨" },
  { id:"arms", label:"팔", match:"category", category:"팔" },
  { id:"core", label:"코어", match:"category", category:"코어" },
  { id:"cardio", label:"유산소", match:"category", category:"유산소" },
  { id:"mobility", label:"모빌리티", match:"category", category:"모빌리티" }
];

const JHL_EXERCISE_FILTER_AXES = [
  { id:"purpose", label:"오늘 목적", options:[
    { id:"all", label:"전체" }, ...JHL_EXERCISE_LIBRARY_PURPOSES
  ]},
  { id:"type", label:"운동 종류", options:[
    { id:"all", label:"전체" }, ...JHL_EXERCISE_LIBRARY_TYPES
  ]},
  { id:"body", label:"부위", options:[
    { id:"all", label:"전체" },
    { id:"하체", label:"하체" }, { id:"가슴", label:"가슴" }, { id:"등", label:"등" },
    { id:"어깨", label:"어깨" }, { id:"팔", label:"팔" }, { id:"코어", label:"코어" },
    { id:"유산소", label:"유산소" }, { id:"모빌리티", label:"모빌리티" }, { id:"전신", label:"전신" }
  ]},
  { id:"equipment", label:"장비", options:[
    { id:"all", label:"전체" }, { id:"맨몸", label:"맨몸" }, { id:"덤벨", label:"덤벨" },
    { id:"바벨", label:"바벨" }, { id:"머신", label:"머신" }, { id:"케이블", label:"케이블" },
    { id:"밴드", label:"밴드" }, { id:"케틀벨", label:"케틀벨" }, { id:"에르그", label:"에르그" },
    { id:"기타", label:"기타" }
  ]}
];

const JHL_EXERCISE_SPECIAL_FILTER_RULES = {
  Pull: {
    logParts:["등"],
    exerciseIds:["biceps_curl","hammer_curl","face_pull"]
  },
  Push: {
    logParts:["가슴","어깨"],
    exerciseIds:["triceps_pushdown","overhead_triceps_extension","dips"]
  },
  "하이록스": {
    exerciseIds:["rowing_machine","burpee","lunge","bodyweight_squat","mountain_climber","jumping_jack"]
  },
  "크로스핏": {
    exerciseIds:["burpee","rowing_machine","deadlift","barbell_back_squat","pushup","pullup","mountain_climber","jumping_jack"]
  }
};

function getJhlExerciseLibraryMatch(exercise, activeFilter, axis){
  if (!activeFilter || activeFilter === "전체" || activeFilter === "all") return true;

  // N10 purpose chips
  if(activeFilter === "down" || (axis === "purpose" && activeFilter === "down")){
    const purposes = exercise.purposes || [];
    const part = exercise.logPart || exercise.category || "";
    return purposes.includes("legs") || part === "하체" || part === "어깨";
  }
  if(activeFilter === "legs" || (axis === "purpose" && activeFilter === "legs")){
    const purposes = exercise.purposes || [];
    const part = exercise.logPart || exercise.category || "";
    return purposes.includes("legs") || part === "하체";
  }
  if(activeFilter === "shoulders_arms" || (axis === "purpose" && activeFilter === "shoulders_arms")){
    const part = exercise.logPart || exercise.category || "";
    return part === "어깨" || part === "팔" || (exercise.purposes || []).includes("push") && /shoulder|arm|삼두|이두|shoulder/i.test(JSON.stringify(exercise.primaryMuscles||[]));
  }
  if(activeFilter === "core" || (axis === "purpose" && activeFilter === "core")){
    return (exercise.purposes || []).includes("core") || exercise.logPart === "코어" || exercise.category === "코어";
  }
  if(activeFilter === "mobility" || (axis === "purpose" && activeFilter === "mobility")){
    return (exercise.purposes || []).includes("mobility") || exercise.category === "모빌리티" || exercise.logPart === "모빌리티";
  }
  if(activeFilter === "full_body" || (axis === "purpose" && activeFilter === "full_body")){
    const purposes = exercise.purposes || [];
    return purposes.includes("full_body") || purposes.includes("cardio") || exercise.logPart === "전신" || exercise.category === "전신";
  }
  if(axis === "format"){
    if(activeFilter === "mobility") return (exercise.purposes || []).includes("mobility") || exercise.category === "모빌리티";
    if(activeFilter === "hyrox") return (exercise.types || []).includes("hyrox") || String(exercise.competition || "").startsWith("HYROX");
    if(activeFilter === "crossfit") return (exercise.types || []).includes("crossfit");
    if(activeFilter === "gif_ready") return false; // handled by library UI with real file check
  }
  // HYROX / CrossFit as type filters (distinct from purpose)
  if(axis === "type" && activeFilter === "hyrox"){
    return (exercise.types || []).includes("hyrox") || String(exercise.competition || "").startsWith("HYROX");
  }
  if(axis === "type" && activeFilter === "crossfit"){
    return (exercise.types || []).includes("crossfit");
  }

  if(axis === "purpose") return (exercise.purposes || []).includes(activeFilter);
  if(axis === "type") return (exercise.types || []).includes(activeFilter);
  if(axis === "body") return exercise.category === activeFilter || exercise.logPart === activeFilter;
  if(axis === "equipment"){
    const equipment = String(exercise.equipment || "");
    if(activeFilter === "기타") return !["맨몸","덤벨","바벨","머신","케이블","밴드","케틀벨","에르그"].some(item => equipment.includes(item));
    return equipment.includes(activeFilter);
  }

  const activeFilterLabel = activeFilter;

  const specialRule = JHL_EXERCISE_SPECIAL_FILTER_RULES[activeFilterLabel];
  if (specialRule) {
    const logPartMatch = (specialRule.logParts || []).includes(exercise.logPart);
    const idMatch = (specialRule.exerciseIds || []).includes(exercise.id);
    return logPartMatch || idMatch;
  }

  const categoryFilter = JHL_EXERCISE_LIBRARY_FILTERS.find(
    (filter) => filter.label === activeFilterLabel && filter.match === "category"
  );
  if (categoryFilter) return exercise.category === categoryFilter.category;

  return exercise.category === activeFilterLabel;
}

const JHL_GUIDE_SYSTEM = {
  workoutGuideCount:12,
  informationGuideCount:4,
  sharedRule:"운동 가이드는 수행 교정과 루틴 연결을, 정보 가이드는 장비·브랜드·영양·생체이론 해설을 담당한다."
};

const JHL_MBTI_GUIDE_PERSONAS = [
  { mbti:"ENTJ", title:"보디빌딩", guideType:"Workout Guide", focus:"보디빌딩식 운동 전반의 정석 가이드.", specialties:["보디빌딩","근비대","정석 폼"] },
  { mbti:"ESTP", title:"크로스핏", guideType:"Workout Guide", focus:"하이리스크 하이리턴의 역동적인 크로스핏 동작.", specialties:["크로스핏","메트콘","폭발성"] },
  { mbti:"ENFJ", title:"하이록스/유산소", guideType:"Workout Guide", focus:"심폐지구력을 끌어올리는 하이록스 및 카디오 트레이닝.", specialties:["하이록스","러닝","카디오"] },
  { mbti:"ISFJ", title:"교정/재활, 모빌리티", guideType:"Workout Guide", focus:"안전한 가동성 확보와 체형 교정 및 재활 동작.", specialties:["교정","재활","모빌리티"] },
  { mbti:"ESTJ", title:"고통을 즐기는 하체", guideType:"Workout Guide", focus:"정신력으로 버티는 고강도 하체 운동.", specialties:["하체","고강도","멘탈 큐"] },
  { mbti:"INTJ", title:"등 운동 전체", guideType:"Workout Guide", focus:"초효율 통제가 필요한 등 근육 타겟팅 운동.", specialties:["등","광배","당기기 패턴"] },
  { mbti:"ESFJ", title:"가슴 운동 전체", guideType:"Workout Guide", focus:"대중적이고 활기찬 가슴 근육 타겟팅 운동.", specialties:["가슴","프레스","플라이"] },
  { mbti:"ISTJ", title:"정확한 고립 (어깨/팔)", guideType:"Workout Guide", focus:"한 치의 오차도 없는 궤적이 필요한 어깨와 팔 고립 운동.", specialties:["어깨","팔","고립"] },
  { mbti:"INFJ", title:"모든 머신/케이블 운동", guideType:"Workout Guide", focus:"궤적 설계와 디테일한 조정이 필요한 머신 및 케이블 운동.", specialties:["머신","케이블","궤적"] },
  { mbti:"ESFP", title:"덤벨/바벨 프리웨이트류", guideType:"Workout Guide", focus:"거울 앞에서 시선을 즐기며 수행하는 프리웨이트 동작.", specialties:["덤벨","바벨","프리웨이트"] },
  { mbti:"ISFP", title:"코어/복근", guideType:"Workout Guide", focus:"호흡과 고도의 집중이 필요한 코어 및 복근 운동.", specialties:["코어","복근","호흡"] },
  { mbti:"INFP", title:"스트레칭/맨몸/홈트", guideType:"Workout Guide", focus:"조용히 자신에게 집중하는 스트레칭 및 맨몸 홈트레이닝.", specialties:["스트레칭","맨몸","홈트"] },
  { mbti:"ISTP", title:"기구/브랜드 설명", guideType:"Information Guide", focus:"각종 헬스 머신과 대형 기구 브랜드의 역학적 스펙 분석.", specialties:["헬스 머신","브랜드","역학"] },
  { mbti:"ENFP", title:"장비/브랜드 설명", guideType:"Information Guide", focus:"보호대, 스트랩, 신발 등 트렌디한 개인 장비 및 브랜드 리뷰.", specialties:["개인 장비","브랜드","리뷰"] },
  { mbti:"INTP", title:"소도구/브랜드 설명", guideType:"Information Guide", focus:"밴드, 폼롤러 등 디테일한 소도구 사용법 및 스펙 설명.", specialties:["소도구","활용법","스펙"] },
  { mbti:"ENTP", title:"생체이론/건강정보/영양학", guideType:"Information Guide", focus:"논문과 데이터를 기반으로 한 건강, 영양, 생리이론 팩트체크.", specialties:["영양학","생체이론","팩트체크"] }
];

function getJhlExercisePurposeForExercise(exercise){
  if (!exercise) return null;
  if (exercise.purposes?.length){
    const purpose = JHL_EXERCISE_LIBRARY_PURPOSES.find(item => item.id === exercise.purposes[0]);
    if(purpose) return purpose.label;
  }
  if (exercise.category === "유산소" || ["rowing_machine","burpee","mountain_climber","jumping_jack"].includes(exercise.id)) return "Cardio";
  if (exercise.category === "코어" || exercise.logPart === "코어") return "Core";
  if (exercise.category === "하체" || exercise.logPart === "하체") return "Legs";
  if (["가슴","어깨"].includes(exercise.logPart) || ["triceps_pushdown","overhead_triceps_extension","dips"].includes(exercise.id)) return "Push";
  if (exercise.logPart === "등" || ["biceps_curl","hammer_curl","face_pull"].includes(exercise.id)) return "Pull";
  return "Full Body";
}

function getJhlExerciseTypeForExercise(exercise){
  if (!exercise) return null;
  if(exercise.types?.length){
    const direct = JHL_EXERCISE_LIBRARY_TYPES.find(type => type.id === exercise.types[0]);
    if(direct) return direct;
  }
  if (exercise.category === "모빌리티" || ["shoulder_external_rotation","band_pull_apart","cat_cow","wall_slide","hip_flexor_stretch","bird_dog"].includes(exercise.id)){
    return JHL_EXERCISE_LIBRARY_TYPES.find(type => type.id === "correction_rehab") || null;
  }
  if (["rowing_machine"].includes(exercise.id)){
    return JHL_EXERCISE_LIBRARY_TYPES.find(type => type.id === "hyrox") || null;
  }
  if (["rowing_machine","burpee","mountain_climber","jumping_jack"].includes(exercise.id)){
    return JHL_EXERCISE_LIBRARY_TYPES.find(type => type.id === "circuit_hiit") || null;
  }
  if (["lat_pulldown","seated_row","triceps_pushdown","face_pull","leg_press"].includes(exercise.id) || exercise.equipment === "머신"){
    return JHL_EXERCISE_LIBRARY_TYPES.find(type => type.id === "bodybuilding");
  }
  if (exercise.equipment === "맨몸"){
    return JHL_EXERCISE_LIBRARY_TYPES.find(type => type.id === "calisthenics_home") || null;
  }
  if (["barbell_back_squat","deadlift","pushup","pullup","lunge"].includes(exercise.id)){
    return JHL_EXERCISE_LIBRARY_TYPES.find(type => type.id === "compound_superset") || null;
  }
  return JHL_EXERCISE_LIBRARY_TYPES.find(type => type.id === "bodybuilding") || null;
}

function getJhlGuidePersonaForExercise(exercise){
  if (!exercise) return null;
  const byMbti = (mbti) => JHL_MBTI_GUIDE_PERSONAS.find(persona => persona.mbti === mbti) || null;

  if((exercise.types || []).includes("crossfit")) return byMbti("ESTP");
  if((exercise.types || []).includes("hyrox")) return byMbti("ENFJ");
  if((exercise.types || []).includes("correction_rehab") || exercise.category === "모빌리티") return byMbti("ISFJ");

  if (["lat_pulldown","seated_row","triceps_pushdown","face_pull","leg_press","rowing_machine"].includes(exercise.id) || exercise.equipment === "머신"){
    return byMbti("INFJ");
  }
  if (exercise.category === "모빌리티") return byMbti("ISFJ");
  if (exercise.category === "코어") return byMbti("ISFP");
  if (exercise.category === "하체") return byMbti("ESTJ");
  if (exercise.category === "가슴") return byMbti("ESFJ");
  if (exercise.category === "등") return byMbti("INTJ");
  if (exercise.category === "유산소") return byMbti("ENFJ");
  if (exercise.equipment === "바벨" || exercise.equipment === "덤벨") return byMbti("ESFP");
  if (exercise.equipment === "밴드") return byMbti("ISFJ");
  if (exercise.equipment === "맨몸") return byMbti("INFP");

  return byMbti("ENTJ");
}

window.JHL_EXERCISE_LIBRARY_PURPOSES = JHL_EXERCISE_LIBRARY_PURPOSES;
window.JHL_EXERCISE_LIBRARY_TYPES = JHL_EXERCISE_LIBRARY_TYPES;
window.JHL_EXERCISE_LIBRARY_FILTERS = JHL_EXERCISE_LIBRARY_FILTERS;
window.JHL_LIBRARY_PURPOSE_CHIPS = JHL_LIBRARY_PURPOSE_CHIPS;
window.JHL_LIBRARY_TYPE_CHIPS = JHL_LIBRARY_TYPE_CHIPS;
window.JHL_LIBRARY_FORMAT_CHIPS = JHL_LIBRARY_FORMAT_CHIPS;
window.JHL_LIBRARY_EQUIPMENT_CHIPS = JHL_LIBRARY_EQUIPMENT_CHIPS;
window.JHL_EXERCISE_FILTER_AXES = JHL_EXERCISE_FILTER_AXES;
window.JHL_GUIDE_SYSTEM = JHL_GUIDE_SYSTEM;
window.JHL_MBTI_GUIDE_PERSONAS = JHL_MBTI_GUIDE_PERSONAS;
window.getJhlExerciseLibraryMatch = getJhlExerciseLibraryMatch;
window.getJhlExercisePurposeForExercise = getJhlExercisePurposeForExercise;
window.getJhlExerciseTypeForExercise = getJhlExerciseTypeForExercise;
window.getJhlGuidePersonaForExercise = getJhlGuidePersonaForExercise;
