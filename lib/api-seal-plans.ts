import type { Locale } from "@/lib/i18n";

export type SealPlanCategory = "process" | "buffer" | "barrier" | "utilities" | "gas";

export type SealPlanNode =
  | "pumpDischarge"
  | "pumpSuction"
  | "internalPassage"
  | "restriction"
  | "filter"
  | "cooler"
  | "pumpingDevice"
  | "cyclone"
  | "externalFluid"
  | "sealChamber"
  | "externalReservoir"
  | "bufferReservoir"
  | "barrierReservoir"
  | "bladderAccumulator"
  | "pistonAccumulator"
  | "externalSystem"
  | "serviceConnection"
  | "utilitySupply"
  | "leakCollector"
  | "gasConnection"
  | "gasPanel"
  | "condensateReservoir"
  | "vaporSystem";

export interface ApiSealPlan {
  code: string;
  category: SealPlanCategory;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  flow: SealPlanNode[];
}

export const API_PLAN_CATEGORIES: {
  id: SealPlanCategory;
  label: Record<Locale, string>;
}[] = [
  {
    id: "process",
    label: { pt: "Circulação de processo", en: "Process circulation", es: "Circulación de proceso" },
  },
  {
    id: "buffer",
    label: { pt: "Fluido de apoio", en: "Support fluid", es: "Fluido de apoyo" },
  },
  {
    id: "barrier",
    label: { pt: "Barreira pressurizada", en: "Pressurized barrier", es: "Barrera presurizada" },
  },
  {
    id: "utilities",
    label: { pt: "Serviços auxiliares", en: "Auxiliary services", es: "Servicios auxiliares" },
  },
  {
    id: "gas",
    label: { pt: "Contenção e gás", en: "Containment and gas", es: "Contención y gas" },
  },
];

export const API_PLAN_NODE_LABELS: Record<SealPlanNode, Record<Locale, string>> = {
  pumpDischarge: { pt: "Descarga da bomba", en: "Pump discharge", es: "Descarga de la bomba" },
  pumpSuction: { pt: "Sucção da bomba", en: "Pump suction", es: "Succión de la bomba" },
  internalPassage: { pt: "Passagem interna", en: "Internal passage", es: "Paso interno" },
  restriction: { pt: "Restrição de fluxo", en: "Flow restriction", es: "Restricción de flujo" },
  filter: { pt: "Filtragem", en: "Filtration", es: "Filtración" },
  cooler: { pt: "Resfriamento", en: "Cooling", es: "Enfriamiento" },
  pumpingDevice: { pt: "Dispositivo de bombeamento", en: "Pumping device", es: "Dispositivo de bombeo" },
  cyclone: { pt: "Separador ciclônico", en: "Cyclone separator", es: "Separador ciclónico" },
  externalFluid: { pt: "Fluido externo limpo", en: "Clean external fluid", es: "Fluido externo limpio" },
  sealChamber: { pt: "Câmara de selagem", en: "Seal chamber", es: "Cámara de sellado" },
  externalReservoir: { pt: "Reservatório externo", en: "External reservoir", es: "Depósito externo" },
  bufferReservoir: { pt: "Reservatório de buffer", en: "Buffer reservoir", es: "Depósito de buffer" },
  barrierReservoir: { pt: "Reservatório de barreira", en: "Barrier reservoir", es: "Depósito de barrera" },
  bladderAccumulator: { pt: "Acumulador com bexiga", en: "Bladder accumulator", es: "Acumulador de vejiga" },
  pistonAccumulator: { pt: "Acumulador com pistão", en: "Piston accumulator", es: "Acumulador de pistón" },
  externalSystem: { pt: "Sistema externo", en: "External system", es: "Sistema externo" },
  serviceConnection: { pt: "Conexões de serviço", en: "Service connections", es: "Conexiones de servicio" },
  utilitySupply: { pt: "Fluido de utilidade", en: "Utility supply", es: "Fluido de servicio" },
  leakCollector: { pt: "Coleta e detecção", en: "Collection and detection", es: "Recolección y detección" },
  gasConnection: { pt: "Conexões para gás", en: "Gas connections", es: "Conexiones para gas" },
  gasPanel: { pt: "Painel de controle de gás", en: "Gas control panel", es: "Panel de control de gas" },
  condensateReservoir: { pt: "Reservatório de condensado", en: "Condensate reservoir", es: "Depósito de condensado" },
  vaporSystem: { pt: "Sistema de vapores", en: "Vapor system", es: "Sistema de vapores" },
};

export const API_SEAL_PLANS: ApiSealPlan[] = [
  {
    code: "01",
    category: "process",
    title: { pt: "Circulação interna", en: "Internal circulation", es: "Circulación interna" },
    summary: {
      pt: "Conduz fluido da região de descarga até a câmara de selagem por uma passagem integrada à bomba, sem tubulação externa.",
      en: "Routes fluid from the discharge region to the seal chamber through an integral pump passage, without external piping.",
      es: "Conduce fluido desde la descarga hasta la cámara de sellado por un paso integrado en la bomba, sin tubería externa.",
    },
    flow: ["pumpDischarge", "internalPassage", "sealChamber"],
  },
  {
    code: "02",
    category: "process",
    title: { pt: "Câmara sem circulação", en: "Dead-ended chamber", es: "Cámara sin circulación" },
    summary: {
      pt: "Mantém a câmara preenchida pelo próprio produto, sem uma circulação intencional de entrada ou retorno.",
      en: "Keeps the chamber filled with process fluid without an intentional inlet or return circulation path.",
      es: "Mantiene la cámara llena con el fluido de proceso sin una ruta intencional de entrada o retorno.",
    },
    flow: ["sealChamber"],
  },
  {
    code: "11",
    category: "process",
    title: { pt: "Recirculação pela descarga", en: "Discharge recirculation", es: "Recirculación desde descarga" },
    summary: {
      pt: "Leva produto da descarga para a câmara de selagem por tubulação externa, normalmente com restrição para controlar a vazão.",
      en: "Takes process fluid from pump discharge to the seal chamber through external piping, normally with a flow restriction.",
      es: "Lleva fluido desde la descarga hasta la cámara de sellado por tubería externa, normalmente con restricción de caudal.",
    },
    flow: ["pumpDischarge", "restriction", "sealChamber"],
  },
  {
    code: "12",
    category: "process",
    title: { pt: "Recirculação com filtragem", en: "Filtered recirculation", es: "Recirculación filtrada" },
    summary: {
      pt: "Acrescenta filtragem ao caminho entre a descarga e a câmara para reter partículas maiores antes do selo.",
      en: "Adds filtration to the discharge-to-chamber path to retain larger particles before the seal.",
      es: "Añade filtración al recorrido entre descarga y cámara para retener partículas mayores antes del sello.",
    },
    flow: ["pumpDischarge", "filter", "restriction", "sealChamber"],
  },
  {
    code: "13",
    category: "process",
    title: { pt: "Retorno para sucção", en: "Return to suction", es: "Retorno a succión" },
    summary: {
      pt: "Retira fluido da câmara e o conduz para a sucção da bomba, promovendo circulação e podendo reduzir a pressão local.",
      en: "Removes fluid from the seal chamber and returns it to pump suction, promoting circulation and potentially lowering chamber pressure.",
      es: "Retira fluido de la cámara y lo devuelve a la succión, promoviendo circulación y pudiendo reducir la presión local.",
    },
    flow: ["sealChamber", "restriction", "pumpSuction"],
  },
  {
    code: "14",
    category: "process",
    title: { pt: "Entrada e retorno combinados", en: "Combined inlet and return", es: "Entrada y retorno combinados" },
    summary: {
      pt: "Combina alimentação pela descarga e retorno para a sucção, estabelecendo um caminho de circulação através da câmara.",
      en: "Combines discharge feed and suction return to establish a circulation path through the seal chamber.",
      es: "Combina alimentación desde descarga y retorno a succión para establecer circulación a través de la cámara.",
    },
    flow: ["pumpDischarge", "restriction", "sealChamber", "pumpSuction"],
  },
  {
    code: "21",
    category: "process",
    title: { pt: "Recirculação resfriada", en: "Cooled recirculation", es: "Recirculación enfriada" },
    summary: {
      pt: "Resfria o produto proveniente da descarga antes de conduzi-lo à câmara de selagem.",
      en: "Cools process fluid from pump discharge before routing it to the seal chamber.",
      es: "Enfría el fluido proveniente de la descarga antes de conducirlo a la cámara de sellado.",
    },
    flow: ["pumpDischarge", "restriction", "cooler", "sealChamber"],
  },
  {
    code: "22",
    category: "process",
    title: { pt: "Recirculação filtrada e resfriada", en: "Filtered and cooled recirculation", es: "Recirculación filtrada y enfriada" },
    summary: {
      pt: "Combina filtragem e resfriamento no circuito externo entre a descarga e a câmara.",
      en: "Combines filtration and cooling in the external circuit from pump discharge to the seal chamber.",
      es: "Combina filtración y enfriamiento en el circuito externo entre la descarga y la cámara.",
    },
    flow: ["pumpDischarge", "filter", "cooler", "sealChamber"],
  },
  {
    code: "23",
    category: "process",
    title: { pt: "Circuito fechado resfriado", en: "Cooled closed loop", es: "Circuito cerrado enfriado" },
    summary: {
      pt: "Um dispositivo de bombeamento do próprio selo circula o fluido da câmara por um trocador de calor e o devolve à câmara.",
      en: "A seal pumping device circulates chamber fluid through a cooler and returns it to the chamber.",
      es: "Un dispositivo de bombeo del sello circula el fluido de la cámara por un enfriador y lo devuelve a la cámara.",
    },
    flow: ["sealChamber", "pumpingDevice", "cooler", "sealChamber"],
  },
  {
    code: "31",
    category: "process",
    title: { pt: "Separação ciclônica", en: "Cyclone separation", es: "Separación ciclónica" },
    summary: {
      pt: "Usa um separador ciclônico para direcionar a fração mais limpa à câmara e devolver a corrente com sólidos para a sucção.",
      en: "Uses a cyclone separator to route the cleaner fraction to the seal chamber and return the solids-rich stream to suction.",
      es: "Usa un separador ciclónico para llevar la fracción más limpia a la cámara y devolver la corriente con sólidos a la succión.",
    },
    flow: ["pumpDischarge", "cyclone", "sealChamber", "pumpSuction"],
  },
  {
    code: "32",
    category: "process",
    title: { pt: "Flush externo limpo", en: "Clean external flush", es: "Flush externo limpio" },
    summary: {
      pt: "Injeta na câmara um fluido limpo de fonte externa, selecionado para ser compatível com o processo e as condições de operação.",
      en: "Injects clean fluid from an external source into the chamber, selected for compatibility with the process and operating conditions.",
      es: "Inyecta en la cámara un fluido limpio de fuente externa, compatible con el proceso y las condiciones de operación.",
    },
    flow: ["externalFluid", "restriction", "sealChamber"],
  },
  {
    code: "41",
    category: "process",
    title: { pt: "Separação e resfriamento", en: "Separation and cooling", es: "Separación y enfriamiento" },
    summary: {
      pt: "Combina separação ciclônica e resfriamento antes de levar a fração condicionada do produto à câmara.",
      en: "Combines cyclone separation and cooling before routing the conditioned process fraction to the seal chamber.",
      es: "Combina separación ciclónica y enfriamiento antes de conducir la fracción acondicionada a la cámara.",
    },
    flow: ["pumpDischarge", "cyclone", "cooler", "sealChamber"],
  },
  {
    code: "51",
    category: "buffer",
    title: { pt: "Reservatório externo sem circulação", en: "External reservoir without circulation", es: "Depósito externo sin circulación" },
    summary: {
      pt: "Mantém uma câmara externa preenchida por fluido proveniente de um reservatório, sem circulação forçada.",
      en: "Keeps an external chamber filled from a reservoir without forced circulation.",
      es: "Mantiene una cámara externa llena desde un depósito sin circulación forzada.",
    },
    flow: ["externalReservoir", "sealChamber"],
  },
  {
    code: "52",
    category: "buffer",
    title: { pt: "Buffer líquido não pressurizado", en: "Unpressurized liquid buffer", es: "Buffer líquido no presurizado" },
    summary: {
      pt: "Emprega um reservatório externo de líquido buffer em arranjo de selo duplo não pressurizado, com circulação e monitoramento do sistema.",
      en: "Uses an external buffer-liquid reservoir for an unpressurized dual-seal arrangement, with system circulation and monitoring.",
      es: "Utiliza un depósito externo de líquido buffer para un arreglo de sello doble no presurizado, con circulación y monitoreo.",
    },
    flow: ["bufferReservoir", "pumpingDevice", "sealChamber", "bufferReservoir"],
  },
  {
    code: "53A",
    category: "barrier",
    title: { pt: "Reservatório de barreira pressurizado", en: "Pressurized barrier reservoir", es: "Depósito de barrera presurizado" },
    summary: {
      pt: "Pressuriza o líquido barreira em um reservatório por meio de gás, mantendo a circulação no arranjo de selo duplo.",
      en: "Uses gas pressure on a barrier-liquid reservoir while the dual-seal arrangement circulates the barrier fluid.",
      es: "Presuriza con gas un depósito de líquido barrera mientras el arreglo de sello doble mantiene la circulación.",
    },
    flow: ["barrierReservoir", "pumpingDevice", "sealChamber", "barrierReservoir"],
  },
  {
    code: "53B",
    category: "barrier",
    title: { pt: "Barreira com acumulador de bexiga", en: "Bladder-accumulator barrier", es: "Barrera con acumulador de vejiga" },
    summary: {
      pt: "Um acumulador com bexiga separa o gás de pressurização do líquido barreira e sustenta a pressão do circuito.",
      en: "A bladder accumulator separates pressurizing gas from the barrier liquid and maintains circuit pressure.",
      es: "Un acumulador de vejiga separa el gas de presurización del líquido barrera y mantiene la presión del circuito.",
    },
    flow: ["bladderAccumulator", "pumpingDevice", "sealChamber", "bladderAccumulator"],
  },
  {
    code: "53C",
    category: "barrier",
    title: { pt: "Barreira com acumulador de pistão", en: "Piston-accumulator barrier", es: "Barrera con acumulador de pistón" },
    summary: {
      pt: "Um acumulador de pistão separa os fluidos e acompanha a referência de pressão definida para o sistema de barreira.",
      en: "A piston accumulator separates the fluids and follows the pressure reference defined for the barrier system.",
      es: "Un acumulador de pistón separa los fluidos y sigue la referencia de presión definida para el sistema de barrera.",
    },
    flow: ["pistonAccumulator", "pumpingDevice", "sealChamber", "pistonAccumulator"],
  },
  {
    code: "54",
    category: "barrier",
    title: { pt: "Sistema externo de barreira", en: "External barrier system", es: "Sistema externo de barrera" },
    summary: {
      pt: "Uma unidade externa fornece, pressuriza e circula o líquido barreira; o escopo pode atender um ou mais pontos conforme o projeto.",
      en: "An external unit supplies, pressurizes and circulates barrier liquid; the project may serve one or more seal points.",
      es: "Una unidad externa suministra, presuriza y circula el líquido barrera; el proyecto puede atender uno o más puntos.",
    },
    flow: ["externalSystem", "sealChamber", "externalSystem"],
  },
  {
    code: "61",
    category: "utilities",
    title: { pt: "Conexões de serviço preparadas", en: "Prepared service connections", es: "Conexiones de servicio preparadas" },
    summary: {
      pt: "Disponibiliza conexões plugadas para uma futura limpeza ou injeção de utilidade na região externa do selo.",
      en: "Provides plugged connections for future cleaning or utility injection at the atmospheric side of the seal.",
      es: "Dispone conexiones tapadas para futura limpieza o inyección de servicio en el lado atmosférico del sello.",
    },
    flow: ["serviceConnection", "sealChamber"],
  },
  {
    code: "62",
    category: "utilities",
    title: { pt: "Quench externo", en: "External quench", es: "Quench externo" },
    summary: {
      pt: "Aplica um fluido de utilidade no lado atmosférico para condicionamento, limpeza ou controle do ambiente externo do selo.",
      en: "Applies a utility fluid on the atmospheric side for conditioning, cleaning or control of the seal's external environment.",
      es: "Aplica un fluido de servicio en el lado atmosférico para acondicionar, limpiar o controlar el entorno externo del sello.",
    },
    flow: ["utilitySupply", "sealChamber"],
  },
  {
    code: "65",
    category: "utilities",
    title: { pt: "Detecção de vazamento líquido", en: "Liquid leakage detection", es: "Detección de fuga líquida" },
    summary: {
      pt: "Coleta vazamento líquido em um reservatório instrumentado para indicar nível ou emitir alarme conforme o projeto.",
      en: "Collects liquid leakage in an instrumented reservoir for level indication or alarm according to the project.",
      es: "Recoge fugas líquidas en un depósito instrumentado para indicar nivel o generar una alarma según el proyecto.",
    },
    flow: ["sealChamber", "leakCollector"],
  },
  {
    code: "71",
    category: "gas",
    title: { pt: "Conexões para gás preparadas", en: "Prepared gas connections", es: "Conexiones para gas preparadas" },
    summary: {
      pt: "Deixa conexões plugadas disponíveis para futura alimentação de gás em um selo de contenção.",
      en: "Leaves plugged connections available for a future gas supply to a containment seal.",
      es: "Deja conexiones tapadas disponibles para futura alimentación de gas a un sello de contención.",
    },
    flow: ["gasConnection", "sealChamber"],
  },
  {
    code: "72",
    category: "gas",
    title: { pt: "Gás buffer para contenção", en: "Buffer gas for containment", es: "Gas buffer para contención" },
    summary: {
      pt: "Um painel controla gás buffer em baixa pressão para a câmara do selo de contenção; o manejo do vazamento pode ser combinado com os planos 75 ou 76.",
      en: "A panel controls low-pressure buffer gas to the containment-seal chamber; leakage handling may be combined with Plans 75 or 76.",
      es: "Un panel controla gas buffer a baja presión para la cámara del sello de contención; el manejo de fugas puede combinarse con los planes 75 o 76.",
    },
    flow: ["gasPanel", "sealChamber", "condensateReservoir"],
  },
  {
    code: "74",
    category: "gas",
    title: { pt: "Gás barreira pressurizado", en: "Pressurized barrier gas", es: "Gas barrera presurizado" },
    summary: {
      pt: "Um painel fornece e controla gás barreira pressurizado para um arranjo de selo duplo a gás.",
      en: "A panel supplies and controls pressurized barrier gas for a dual gas-seal arrangement.",
      es: "Un panel suministra y controla gas barrera presurizado para un arreglo de sello doble a gas.",
    },
    flow: ["gasPanel", "sealChamber"],
  },
  {
    code: "75",
    category: "gas",
    title: { pt: "Coleta de vazamento condensável", en: "Condensable leakage collection", es: "Recolección de fuga condensable" },
    summary: {
      pt: "Conduz vazamentos condensados da câmara de contenção para um reservatório, permitindo coleta e monitoramento de nível.",
      en: "Routes condensed leakage from the containment chamber to a reservoir for collection and level monitoring.",
      es: "Conduce fugas condensadas desde la cámara de contención hasta un depósito para recolección y monitoreo de nivel.",
    },
    flow: ["sealChamber", "condensateReservoir"],
  },
  {
    code: "76",
    category: "gas",
    title: { pt: "Condução de vazamento gasoso", en: "Noncondensing leakage routing", es: "Conducción de fuga gaseosa" },
    summary: {
      pt: "Conduz vapores ou gases não condensáveis da câmara de contenção para um sistema seguro de coleta, descarte ou tratamento.",
      en: "Routes noncondensing vapor or gas leakage from the containment chamber to a safe collection, disposal or treatment system.",
      es: "Conduce vapores o gases no condensables desde la cámara de contención hasta un sistema seguro de recolección, descarga o tratamiento.",
    },
    flow: ["sealChamber", "vaporSystem"],
  },
];

export const API_SEAL_PLAN_CODES = API_SEAL_PLANS.map((plan) => plan.code);
