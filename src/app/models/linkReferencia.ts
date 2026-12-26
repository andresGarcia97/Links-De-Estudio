import * as Keys from './keys'
import { Referencia } from './models';

export class LinkReferencia {

    public components: Map<string, Referencia> = new Map<string, Referencia>([
        ...AGILES_REF,          ...CONTAINERS_REF,          ...ANALISIS_REF,
        ...ARQUITECTURAS_REF,   ...BUENAS_PRACTICAS_REF,    ...ARQUITECTURAS_IMPL_REF,
        ...COMPILACION_REF,     ...HARDWARE_REF,            ...ESTRATEGIAS_DESARROLLO_REF,
        ...FRAMEWORKS_REF,      ...PATRONES_ADVANCED_REF,   ...USER_HISTORIES_REF,
        ...MALAS_PRACTICAS_REF, ...META_CARATERISTICAS_REF, ...META_ESTRUCTURAS_REF,
        ...METODOLOGIAS_REF,    ...NUBE_REF,                ...ANALISIS_DATA_REF,
        ...PARADIGMAS_REF,      ...PATRONES_REF,            ...CONOCIMIENTO_PSICOLOGICO_REF,
        ...POO_REF,             ...TESTING_REF,             ...TESTING_ADVANCED_REF,
        ...REFACTORING_REF,     ...REQUISITOS_REF,          ...PRINCIPIOS_REF,
        ...SECURITY_REF,        ...SMELL_CODES_REF,         ...PERSISTENCY_REF,
        ...UML_REF,             ...VERSIONAMIENTO_REF,      ...CONOCIMIENTO_EMPIRICO_REF,
        ...WEB_REF,             ...LEYES_REF,               ...NEURO_MARKETING_REF,
        ...CI_CD_REF,           ...APIS_REF,                ...PERSISTENCY_ADVANCED_REF,
        ...MICRO_SERVICES_REF,  ...SYSTEM_DESIGN_REF,       ...MICRO_SERVICES_ADVANCED_REF,
        ...OBSERVABILIDAD_REF,  ...EJECUCION_REF,           ...PERSISTENCY_INTERMEDIATE_REF,
        ...GIT_REF,             ...PEOPLE_REF,              ...SECURITY_ATTACKS_REF,
        ...CALIDAD_REF,         ...BUILD_REF
    ]);

    public routesAndSections: Map<string, string> = new Map<string, string>([
        [ANALISIS_KEY, 'analisis'],     [ANALISIS_DATA_KEY, 'analisis-datos'],  [META_CARACTERISTICAS_KEY, 'metacaracteristicas'],
        [AGILES_KEY, 'agiles'],         [OBSERVABILIDAD_KEY, 'observabilidad'], [CONOCIMIENTO_EMPIRICO_KEY, 'conocimiento-empirico'],
        [UML_KEY, 'uml'],               [PERSISTENCY_KEY, 'bases-de-datos'],    [ESTRATEGIAS_DESARROLLO_KEY, 'estrategias-de-desarrollo'],
        [GIT_KEY, 'git'],               [METODOLOGIAS_KEY, 'metodologias'],     [BUENAS_PRACTICAS_KEY, 'buenas-practicas'],
        [CALIDAD_KEY, 'calidad'],       [COMPILACION_KEY, 'compilacion'],       [MALAS_PRACTICAS_KEY, 'malas-practicas'],
        [LEYES_KEY, 'leyes'],           [CONTENEDORES_KEY, 'contenedores'],     [CONOCIMIENTO_PSICOLOGICO_KEY, 'conocimiento-psicologico'],
        [POO_KEY, 'poo'],               [FRAMEWORKS_KEY, 'frameworks'],         [NEURO_MARKETING_KEY, 'neuro-marketing'],
        [WEB_KEY, 'web'],               [PRINCIPIOS_KEY, 'principios'],         [PERSISTENCY_ADVANCED_KEY, 'bd-avanzado'],
        [APIS_KEY, 'apis'],             [MICRO_SERVICES_KEY, 'microservices'],  [USER_HISTORIES_KEY, 'historias-de-usuario'],
        [PARADIGMAS_KEY, 'paradigmas'], [SMELL_CODES_KEY, 'smells-codes'],      [META_ESTRUCTURAS_KEY, 'meta-estructuras'],
        [HARDWARE_KEY, 'hardware'],     [REFACTORING_KEY, 'refactorizacion'],   [PATRONES_ADVANCED_KEY, 'patrones-avanzado'],
        [REQUISITOS_KEY, 'requisitos'], [VERSIONAMIENTO_KEY, 'versionamiento'], [TESTING_ADVANCED_KEY, 'testing-avanzado'],
        [NUBE_KEY, 'nube'],             [ARQUITECTURAS_KEY, 'arquitecturas'],   [SECURITY_ATTACKS_KEY, 'seguridad-ataques'],
        [TESTING_KEY, 'testing'],       [SYSTEM_DESIGN_KEY, 'system-design'],   [MICRO_SERVICES_ADVANCED_KEY, 'microservices-avanzado'],
        [PEOPLE_KEY, 'personas'],       [EJECUCION_KEY, 'ejecucion'],           [PERSISTENCY_INTERMEDIATE_KEY, 'bd-intermedio'],
        [SECURITY_KEY, 'seguridad'],    [CI_CD_KEY, 'ci-cd-infraestructura'],   [ARQUITECTURAS_IMPL_KEY, 'arquitecturas-impl'],
        [PATRONES_KEY, 'patrones'],     [BUILD_KEY, 'build']
    ]);

    public getLastKeyByType(type: 'read' | 'update'): string {

        let lastKey = '';
        let lastDate: Date | null = null;

        for (const [key, referencia] of this.components) {

            const dateValue = type === 'read'
                ? referencia.dateRead
                : referencia.dateUpdate;

            if (!dateValue) {
                continue;
            }

            const currentDate = new Date(dateValue);

            if (!lastDate || currentDate > lastDate) {
                lastDate = currentDate;
                lastKey = key;
            }
        }

        return lastKey;
    }

}

export const AGILES_KEY = 'Agiles';
export const AGILES_REF = new Map<string, Referencia>([
    [Keys.AGILES_MOSCOW_RICE, new Referencia('https://www.itdo.com/blog/moscow-que-es-y-como-priorizar-en-el-desarrollo-de-tu-aplicacion/', 'MOSCOW & RICE', AGILES_KEY, 'MOSCOW & RICE', '2024/05/01', '2026/07/05')
        .addRelatedItems(Keys.ANALISIS_DATA_MVP)
        .addMoreReferences('https://www.linkedin.com/posts/jsalvadorb-project-manager_todo-es-prioridad-es-una-de-las-frases-share-7478133988042174465-jMQd/')
    ],
    [Keys.AGILES_SCORING, new Referencia('https://www.growingscrummasters.com/keywords/theme-scoring/', 'Theme Scoring', AGILES_KEY, 'Theme Scoring', '2021/05/17', '2025/09/04')
        .addMoreReferences('https://comunidad.iebschool.com/metodologiasparaelcambio/2014/03/23/priorizando-historias-de-usuario/')
    ],
    [Keys.AGILES_MUDA, new Referencia('https://prevencontrol.com/prevenblog/las-7-mudas', 'Desperdicio', AGILES_KEY, 'MUDA', '2021/05/24', '2026/04/20')
        .addRelatedItems(Keys.PEOPLE_PEOPLE_PROCESS_TECNOLOGY)
    ],
    [Keys.AGILES_5S, new Referencia('https://www.gestiopolis.com/5s-seiri-seiton-seiso-seiketsu-y-shitsuke-base-de-la-mejora-continua/', 'Seiri, Seiton, Seiso, Seiketsu, Shitsuke', AGILES_KEY, '5S - Kaizen', '2026/04/29')
        .addRelatedItems(Keys.METODOLOGIAS_KAIZEN)
    ],
    [Keys.AGILES_MUDA_SOFTWARE, new Referencia('https://medium.com/@techworldwithmilan/7-wastes-of-software-development-8febe264c5a8', 'Desperdicio en el software', AGILES_KEY, 'Muda Software', '2021/06/06', '2024/05/01')],
    [Keys.AGILES_PLANNING_POKER, new Referencia('https://www.estratecno.com/blog/planning-poker-como-utilizar-la-tecnica-de-estimacion-agil.html', 'Planning Poker y la estimación agil', AGILES_KEY, 'Planning Poker', '2021/06/14', '2024/08/19')],
    [Keys.AGILES_MANIFEST_AGIL, new Referencia('https://agilemanifesto.org/iso/es/manifesto.html', 'Manifiesto Agil', AGILES_KEY, 'Manifiesto Agil', '2021/02/07', '2026/10/15')],
    [Keys.AGILES_MANIFEST_PRINCIPLES_AGIL, new Referencia('https://agilemanifesto.org/iso/es/principles.html', 'Principios Agiles', AGILES_KEY, 'Principios Agiles', '2022/07/27', '2026/10/15')],
    [Keys.AGILES_SPIKE, new Referencia('https://www.scrumio.com/blog/que-es-un-spike/', 'Spike', AGILES_KEY, 'Spike', '2022/08/14', '2024/05/01')],
    [Keys.AGILES_DEMING, new Referencia('https://www.eurofins-environment.es/es/el-ciclo-deming-que-consiste-y-como-ayuda-gestion-procesos/', 'Ciclo de Deming', AGILES_KEY, 'Ciclo de Deming', '2023/01/06', '2024/05/01')],
    [Keys.AGILES_ESTIMATION_LAWS, new Referencia('https://www.javiergarzas.com/2023/07/descifrando-las-leyes-de-la-estimacion-agil.html', 'Leyes de estimación agil', AGILES_KEY, 'Estimaciones', '2023/12/08')],
    [Keys.AGILES_REQUISITOS_AGILES, new Referencia('https://www.javiergarzas.com/2019/12/los-requisitos-nunca-se-entienden-y-el-usuario-sabe-lo-que-quiere-cuando-lo-ve-funcionando.html', 'Entender los Requisitos', AGILES_KEY, 'Requisitos', '2024/03/10')],
    [Keys.AGILES_OUTPUT_AND_OUTCOME, new Referencia('https://www.linkedin.com/pulse/impact-vs-output-outcome-t%C3%A9cnicas-para-outcomes-guzm%C3%A1n-/', 'Output & Outcome', AGILES_KEY, 'Impacto y entrega de valor', '2024/05/25')],
    [Keys.AGILES_PRIORITIZATION, new Referencia('https://www.javiergarzas.com/2023/10/las-3-matrices-de-priorizacion-agil.html', 'Priorización', AGILES_KEY, 'Priorización', '2024/08/19')],
    [Keys.AGILES_STAR, new Referencia('https://www.deel.com/es/blog/que-es-metodo-star-como-usarlo/', 'Metodo STAR', AGILES_KEY, 'STAR', '2025/01/08')
        .addRelatedItems(Keys.PEOPLE_PEOPLE_PROCESS_TECNOLOGY)
    ],
    [Keys.AGILES_CRC, new Referencia('https://agilemodeling.com/artifacts/crcmodel.htm', 'Tarjetas Clase-Responsabilidad-Colaborador', AGILES_KEY, 'Tarjetas CRC', '2023/12/11', '2025/04/21')
        .addRelatedItems(Keys.POO_POO, Keys.USER_HISTORIES_USE_CASE_REQUISITOS, Keys.METODOLOGIAS_MODEL_XP, Keys.UML_CLASES)
    ],
    [Keys.AGILES_MVP_PROTOTYPE_POC, new Referencia('https://railsware.com/blog/mvp-prototype-poc/', 'MVP Vs Prototipo Vs POC', AGILES_KEY, 'MVP Vs Prototipo Vs POC', '2026/04/20')
        .addRelatedItems(Keys.PRINCIPIOS_POC, Keys.ANALISIS_DATA_MVP, Keys.ESTRATEGIAS_DESARROLLO_SDLC, Keys.PEOPLE_PRODUCT_CHALLENGES)
    ],
    [Keys.AGILES_DEUDA_TECNICA, new Referencia('https://domix.codes/blog/deuda-tecnica-sprint-en-sprint/', 'Deuda tecnica en metodologias agiles', AGILES_KEY, 'Deuda tecnica', '2026/04/29')
        .addRelatedItems(Keys.REFACTORING_DEUDA_TECNICA_TYPES, Keys.REFACTORING_MANAGE_DEUDA_TECNICA, Keys.REQUISITOS_PRAGMATIC_ENGINEER, Keys.PATRONES_ANTI_PATRONES_PM)
    ]
]);

export const ANALISIS_KEY = 'Analisis';
export const ANALISIS_REF = new Map<string, Referencia>([
    [Keys.ANALISIS_COMPORTAMIENTO, new Referencia('https://es.wikipedia.org/wiki/Modelo_de_comportamiento_(inform%C3%A1tica)', 'Comportamiento del sistema', ANALISIS_KEY, 'Comportamiento', '2021/04/24', '2025/03/29')
        .addRelatedItems(Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS, Keys.ESTRATEGIAS_DESARROLLO_BDD)
    ],
    [Keys.ANALISIS_DISENO, new Referencia('https://www.bravent.net/la-importancia-de-un-buen-diseno-del-software/', 'Ventajas de un buen diseño', ANALISIS_KEY, 'Un buen diseño', '2021/04/24')],
    [Keys.ANALISIS_MODEL_DOMAIN, new Referencia('https://es.stackoverflow.com/questions/102490/que-es-el-modelo-de-dominio-en-dise%C3%B1o-de-software', 'Modelo de Dominio', ANALISIS_KEY, 'Modelo de dominio', '2022/03/24', '2026/08/23')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.POO_COMPOSICION, Keys.POO_POO)
        .addMoreReferences('https://www.redalyc.org/jatsRepo/4768/476862530003/html/index.html', 'https://www.thoughtworks.com/es-es/insights/blog/agile-project-management/domain-modeling-what-you-need-to-know-before-coding')
    ],
    [Keys.ANALISIS_TIME_COMPLEXITY, new Referencia('https://www.freecodecamp.org/news/big-o-cheat-sheet-time-complexity-chart/', 'Big O Notación', ANALISIS_KEY, 'Big O Notación', '2022/12/30', '2025/03/29')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_COMPLEJIDAD_ALGORITMICA, Keys.BUENAS_PRACTICAS_COMPLEJIDAD_COGNITIVA)
    ],
    [Keys.ANALISIS_MANIFEST_REACTIVE, new Referencia('https://www.reactivemanifesto.org/es', 'Manifiesto Reactivo', ANALISIS_KEY, 'Manifiesto Reactivo', '2023/02/19', '2024/12/10')
        .addMoreReferences('https://medium.com/@jayphelps/backpressure-explained-the-flow-of-data-through-software-2350b3e77ce7')
    ],
    [Keys.ANALISIS_DECLINE_DESIGN, new Referencia('https://uxdesign.cc/the-decline-in-design-thinking-8fd0145fb4d2', 'Declive del diseño', ANALISIS_KEY, 'Declive del Diseño', '2023/07/23')],
    [Keys.ANALISIS_OPINIONATED_NO, new Referencia('https://www.baeldung.com/cs/opinionated-software-design', 'Diseño con & sin opiniones', ANALISIS_KEY, 'Diseño con/sin opiniones', '2023/11/11')],
    [Keys.ANALISIS_ALGORITHMS, new Referencia('https://medium.com/@zgokceaynaci/a-journey-through-the-world-of-algorithms-554bfffcee97', 'Algoritmos', ANALISIS_KEY, 'Algoritmos', '2024/07/27')
        .addRelatedItems(Keys.COMPILACION_GRAFOS, Keys.EJECUCION_BACKTRACKING)
    ],
    [Keys.ANALISIS_HIGH_LEVEL_VS_LOW_LEVEL, new Referencia('https://www.baeldung.com/cs/hld-lld', 'High Level Vs Low Level', ANALISIS_KEY, 'High Level Vs Low Level', '2024/09/20')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_SDLC, Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.PERSISTENCY_ERD)
    ],
    [Keys.ANALISIS_TYPE_EVENTS, new Referencia('https://solace.com/blog/events-schemas-payloads/', 'Tipos de Eventos', ANALISIS_KEY, 'Tipos de Eventos', '2025/10/21')
        .addRelatedItems(Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION, Keys.VERSIONAMIENTO_EVOLUTION_SCHEMA_AND_SCHEMA_REGISTRY, Keys.MICROSERVICES_ADVANCED_PRODUCER_CONSUMER_PROBLEM, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.PERSISTENCY_ADVANCED_CONSISTENCY_EVENTUAL, Keys.NUBE_PACELC, Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.ANALISIS_DATA_ETL_ELT)
        .addMoreReferences('https://www.confluent.io/blog/spring-kafka-can-your-kafka-consumers-handle-a-poison-pill/')
    ],
    [Keys.ANALISIS_DOMAIN_EVENTS, new Referencia('https://medium.com/yield-studio/ddd-do-not-leak-your-domain-events-456919346273', 'Domain Events', ANALISIS_KEY, 'Domain Events', '2025/02/28')
        .addRelatedItems(Keys.POO_COUPLING_AND_COHESION, Keys.ESTRATEGIAS_DESARROLLO_DDD)
    ],
    [Keys.ANALISIS_LIGHT_EVENTS_VS_RICH_EVENTS, new Referencia('https://theburningmonk.com/2024/11/when-to-use-light-events-vs-rich-events-in-event-driven-architectures/', 'Light Events VS Rich Events', ANALISIS_KEY, 'Light/Rich Events', '2024/12/08')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.PERSISTENCY_NORMALIZATION, Keys.ESTRATEGIAS_DESARROLLO_DDD)
    ],
    [Keys.ANALISIS_DELIVERY_GUARANTEE, new Referencia('https://docs.confluent.io/kafka/design/delivery-semantics.html', 'Delivery Guarantee', ANALISIS_KEY, 'Delivery Guarantee', '2025/03/21')
        .addRelatedItems(Keys.MICROSERVICES_ADVANCED_PRODUCER_CONSUMER_PROBLEM, Keys.APIS_IDEMPOTENCIA)
    ],
    [Keys.ANALISIS_COHESERS_DECOUPLERS, new Referencia('https://itnext.io/cohesers-and-decouplers-ecac2964081a', 'Cohesores y Desacopladores ', ANALISIS_KEY, 'Desacoplamiento', '2025/04/07')
        .addRelatedItems(Keys.POO_COUPLING_AND_COHESION, Keys.ARQUITECTURAS_IMPL_MONOLITOS, Keys.EJECUCION_DEAD_LOCKS, Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, Keys.SECURITY_ATTACK_CONDICION_CARRERA_TOCTOU, Keys.PERSISTENCY_ADVANCED_SCALING_DB, Keys.LEYES_CONWAY)
    ],
    [Keys.ANALISIS_BOUNDED_CONTEXT, new Referencia('https://martinfowler.com/bliki/BoundedContext.html', 'Bounded Context', ANALISIS_KEY, 'Bounded Context', '2025/06/02')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_AGGREGATES, Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.PEOPLE_LANGUAGE_UBICUOS, Keys.POO_COUPLING_AND_COHESION)
    ],
    [Keys.ANALISIS_MULTI_BOUNDED_CONTEXT, new Referencia('https://medium.com/ssense-tech/ddd-beyond-the-basics-mastering-multi-bounded-context-integration-ca0c7cec6561', 'Multi Bounded Context', ANALISIS_KEY, 'Multi Bounded Context', '2025/10/25')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.META_ESTRUCTURAS_SCOPE, Keys.PEOPLE_LANGUAGE_UBICUOS, Keys.PATRONES_ADVANCED_CLOUD_DESIGN_PATTERNS, Keys.ESTRATEGIAS_DESARROLLO_VERTICAL)
        .addMoreReferences('https://verraes.net/2025/08/domain-and-bounded-contexts-dont-map-one-on-one/', 'https://medium.com/ssense-tech/domain-driven-design-everything-you-always-wanted-to-know-about-it-but-were-afraid-to-ask-a85e7b74497a')
    ],
    [Keys.ANALISIS_STRATEGIC_DESIGN, new Referencia('https://medium.com/@lambrych/domain-driven-design-ddd-strategic-design-explained-55e10b7ecc0f', 'Diseño estrategico', ANALISIS_KEY, 'Diseño estrategico', '2025/07/10')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_AGGREGATES, Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.PEOPLE_LANGUAGE_UBICUOS, Keys.META_ESTRUCTURAS_VALUE_OBJECTS, Keys.REQUISITOS_BUSINESS_VALUE)
        .addMoreReferences('https://www.workingsoftware.dev/fundamental-techniques-for-software-architects/#context-mapping')
    ],
    [Keys.ANALISIS_TACTIC_DESIGN, new Referencia('https://medium.com/@lambrych/eventstorming-for-domain-driven-design-strengths-and-limitations-3f0b49009c38', 'Event Storming & Diseño tactico', ANALISIS_KEY, 'Diseño tactico', '2025/07/13')
        .addRelatedItems(Keys.VERSIONAMIENTO_DOCUMENT_ARQUITECTURE, Keys.NUBE_MIGRATIONS, Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.USER_HISTORIES_USER_HISTORIES, Keys.PATRONES_ADVANCED_PERSISTENCE_PATTERNS, Keys.PATRONES_ADVANCED_DISTRIBUTED_SYSTEMS, Keys.POO_FACTORY_METODS)
        .addMoreReferences('https://medium.com/@lambrych/can-eventstorming-guide-the-design-workflow-6f75d8aa20e0')
    ],
    [Keys.ANALISIS_PROJECTIONS, new Referencia('https://event-driven.io/en/projections_and_read_models_in_event_driven_architecture/', 'Event Driven Arquitecture & Projections', ANALISIS_KEY, 'Proyecciones', '2026/05/23')
        .addRelatedItems(Keys.PATRONES_ADVANCED_PERSISTENCE_PATTERNS, Keys.PATRONES_ADVANCED_CQRS, Keys.APIS_IDEMPOTENCIA, Keys.SECURITY_ATTACK_CONDICION_CARRERA_TOCTOU, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN)
    ],
    [Keys.ANALISIS_CORE_VALUES_SOFTWARE_ENGINEER, new Referencia('https://anitsh.medium.com/core-values-of-a-successful-software-engineer-245801ba7247', 'Core Values Software Engineer', ANALISIS_KEY, 'Core Values', '2026/06/06')],
    [Keys.ANALISIS_ASYNCHRONUS_WORKFLOW, new Referencia('https://www.linkedin.com/posts/raulcejas04_softwarearchitecture-distributedsystems-backendengineering-share-7469727928717762560-bKEk/', 'Kafka vs RabbitMQ vs SQS', ANALISIS_KEY, 'Flujo asincrono', '2026/06/25', '2026/08/19')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.SYSTEM_DESIGN_QUEUES, Keys.ANALISIS_DATA_STREAMING_VS_MESSAGING, Keys.PATRONES_ADVANCED_MESSAGING)
        .addMoreReferences('https://www.linkedin.com/posts/kafka-rabbitmq-or-sqs-here-is-the-one-share-7492149113451634688-etnk/', 'https://codingprotocols.com/toolkit/comparisons/kafka-vs-rabbitmq-vs-sqs')
    ],
    [Keys.ANALISIS_EXCEPTION_DESIGN, new Referencia('https://medium.com/but-it-works-on-my-machine/the-trap-of-checked-exceptions-when-to-catch-and-when-to-throw-in-java-ffec454b00bb', 'Analisis & Excepciones', ANALISIS_KEY, 'Analisis & Excepciones', '2026/07/14')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_RESULT_OBJECT, Keys.BUENAS_PRACTICAS_EXCEPTIONS, Keys.MALAS_PRACTICAS_LOG_AND_THROW, Keys.META_CARACTERISTICAS_EXCEPTIONS, Keys.POO_HERENCIA, Keys.BUILD_ERRORS_AND_EXCEPTIONS, Keys.POO_ABSTRACTIONS)
    ],
    [Keys.ANALISIS_FAIL_FAST_FAIL_SAFE, new Referencia('https://medium.com/javarevisited/failure-is-required-understanding-fail-safe-and-fail-fast-strategies-ac9112fe056d', 'Fail Fast & Fail Safe', ANALISIS_KEY, 'Fail Fast & Fail Safe', '2026/10/11')
        .addRelatedItems(Keys.SYSTEM_DESIGN_RESILIENCE, Keys.PATRONES_ADVANCED_RESILIENCIA, Keys.PEOPLE_POST_MORTEM, Keys.OBSERVABILIDAD_OBSERVABILITY)
        .addMoreReferences('https://sre.google/sre-book/addressing-cascading-failures/')
    ]
]);

export const SYSTEM_DESIGN_KEY = 'System-Design';
export const SYSTEM_DESIGN_REF = new Map<string, Referencia>([
    [Keys.SYSTEM_DESIGN_QUEUES, new Referencia('https://levelup.gitconnected.com/message-queues-in-system-design-0440a1221023', 'Colas in System Design', SYSTEM_DESIGN_KEY, 'Message Queues', '2024/09/01', '2025/09/21')
        .addRelatedItems(Keys.META_ESTRUCTURAS_ESTRUCTURAS_DATOS_II, Keys.APIS_REST_VS_MESSAGING, Keys.PATRONES_ADVANCED_MESSAGING, Keys.ANALISIS_DATA_BATCH_VS_STREAM, Keys.MICROSERVICES_ADVANCED_IDEMPOTENCY_I)
        .addMoreReferences('https://solace.com/products/event-broker/messaging-patterns-queue-types/', 'https://airbyte.com/data-engineering-resources/rabbitmq-vs-kafka')
    ],
    [Keys.SYSTEM_DESIGN_QUEUES_UNBOUNDED, new Referencia('https://dev.to/tpmsh/unbounded-queues-the-silent-killer-of-production-services-4me3', 'Colas ilimitadas', SYSTEM_DESIGN_KEY, 'Unbounded Queues', '2026/12/25')
        .addRelatedItems(Keys.MICROSERVICES_ADVANCED_PROCESSING_ARCHETYPES, Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, Keys.EJECUCION_PROCESS_AND_THREADS, Keys.MICROSERVICES_PUSH_POLL, Keys.PARADIGMAS_REACTIVO, Keys.MICROSERVICES_ADVANCED_PRODUCER_CONSUMER_PROBLEM, Keys.APIS_HTTP_CODES)
        .addMoreReferences('https://sre.google/sre-book/addressing-cascading-failures/')
    ],
    [Keys.SYSTEM_DESIGN_CONCEPTS_I, new Referencia('https://www.linkedin.com/posts/brijpandeyji_top-12-system-design-concepts-every-developer-activity-7238729739065069568-h1t6/', 'System Design Concepts I', SYSTEM_DESIGN_KEY, 'System Design Concepts I', '2024/09/29')
        .addMoreReferences('https://medium.com/womenintechnology/28-core-system-design-concepts-explained-through-the-failures-they-prevent-35af0377520f')
    ],
    [Keys.SYSTEM_DESIGN_CONCEPTS_II, new Referencia('https://www.linkedin.com/posts/alexxubyte_systemdesign-coding-interviewtips-activity-7320110326635520001-mdMb/', 'System Design Concepts II', SYSTEM_DESIGN_KEY, 'System Design Concepts II', '2025/04/21')
        .addMoreReferences('https://codefarm0.medium.com/22-scenario-based-system-design-questions-that-reveal-how-real-systems-actually-break-7c75de3c5cd2')
    ],
    [Keys.SYSTEM_DESIGN_CONCEPTS_III, new Referencia('https://medium.com/javarevisited/21-essential-system-design-building-blocks-for-software-engineers-c5f4120549c4', 'System Design Concepts III', SYSTEM_DESIGN_KEY, 'System Design Concepts III', '2025/05/03')
        .addMoreReferences('https://medium.com/javarevisited/how-to-actually-get-good-at-system-design-without-feeling-lost-67fd7d1c9f59')
    ],
    [Keys.SYSTEM_DESIGN_CONCEPTS_IV, new Referencia('https://medium.com/@pudarimadhavi99/i-thought-i-understood-system-design-then-these-21-concepts-proved-me-wrong-4fd9a485b206', 'System Design Concepts IV', SYSTEM_DESIGN_KEY, 'System Design Concepts IV', '2026/05/10')
        .addMoreReferences('https://medium.com/@shanureddy/you-think-youre-a-senior-engineer-these-9-architecture-traps-will-prove-you-wrong-b745db6d1525')
    ],
    [Keys.SYSTEM_DESIGN_CONCEPTS_V, new Referencia('https://medium.com/lets-code-future/70-system-design-terms-every-beginner-should-know-c8f034b44be4/', 'System Design Concepts V', SYSTEM_DESIGN_KEY, 'System Design Concepts V', '2026/09/06')
        .addMoreReferences('https://stackoverflow.com/questions/9762101/what-is-linearizability', 'https://shahjerry33.medium.com/clock-skew-time-can-change-anything-0bb84e9635de', 'https://medium.com/helpshift-engineering/load-shedding-in-web-services-9fa8cfa1ffe4')
    ],
    [Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE, new Referencia('https://levelup.gitconnected.com/single-point-of-failure-spof-in-system-design-c8bbac5af993', 'Single Point Of Failure', SYSTEM_DESIGN_KEY, 'SPOF', '2024/12/07')
        .addRelatedItems(Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS)
    ],
    [Keys.SYSTEM_DESIGN_I, new Referencia('https://newsletter.systemdesigncodex.com/p/how-to-do-well-in-system-design-interviews', 'System Design I', SYSTEM_DESIGN_KEY, 'System Design I', '2025/02/16')
        .addRelatedItems(Keys.REQUISITOS_FUNCIONALES, Keys.REQUISITOS_NO_FUNCIONALES, Keys.PERSISTENCY_INTERMEDIATE_SQL_NO_SQL, Keys.WEB_USER_XPERIENCE, Keys.PERSISTENCY_DENORMALIZATION, Keys.PERSISTENCY_NORMALIZATION)
    ],
    [Keys.SYSTEM_DESIGN_II, new Referencia('https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction', 'System Design II', SYSTEM_DESIGN_KEY, 'System Design II', '2025/02/16')
        .addRelatedItems(Keys.APIS_API_FIRST, Keys.CONTENEDORES_ORCHESTRATION, Keys.CD_CI_IAS_CODE, Keys.HARDWARE_ESCALAMIENTO, Keys.META_CARACTERISTICAS_CACHE, Keys.NUBE_PACELC)
    ],
    [Keys.SYSTEM_DESIGN_III, new Referencia('https://cloudwithazeem.medium.com/google-l7-system-design-interview-lessons-0b3834fded07/', 'System Design III', SYSTEM_DESIGN_KEY, 'System Design III', '2026/09/12')
        .addRelatedItems(Keys.ARQUITECTURAS_MISTAKES_II, Keys.ARQUITECTURAS_MISTAKES_I, Keys.HARDWARE_ESCALAMIENTO, Keys.CD_CI_FAILOVER, Keys.OBSERVABILIDAD_COMMON_METRICS_I, Keys.REQUISITOS_TRADE_OFF, Keys.PATRONES_ANTI_PATTERNS, Keys.VERSIONAMIENTO_BACKWARD_AND_BREAKING_CHANGES)
        .addMoreReferences('https://engineeringatscale.substack.com/p/system-design-interview-success-six-step-framework', 'https://codefarm0.medium.com/12-interview-questions-that-separate-real-architects-from-paper-tigers-196e41b8d44a')
    ],
    [Keys.SYSTEM_THINKING_I, new Referencia('https://medium.com/nerd-for-tech/part-2-applying-systems-thinking-to-software-development-e98cbd195a83', 'Pensamiento Sistemico I', SYSTEM_DESIGN_KEY, 'Pensamiento Sistemico I', '2025/03/29', '2025/08/03')
        .addRelatedItems(Keys.APIS_REST_VS_MESSAGING, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.LEYES_LEHMAN, Keys.LEYES_CONWAY, Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.VERSIONAMIENTO_BACKWARD_AND_BREAKING_CHANGES, Keys.HARDWARE_ESCALAMIENTO, Keys.ANALISIS_DATA_TGS)
        .addMoreReferences('https://medium.com/nerd-for-tech/part-1-a-systems-thinking-primer-fe75f9e92c91')
    ],
    [Keys.SYSTEM_THINKING_II, new Referencia('https://medium.com/illumination/thinking-in-systems-how-to-approach-complex-software-problems-513039f81782', 'Pensamiento Sistemico II', SYSTEM_DESIGN_KEY, 'Pensamiento Sistemico II', '2025/08/03')
        .addRelatedItems(Keys.ANALISIS_DATA_TGS, Keys.TESTING_GRAFOS_CAUSA_EFECTO, Keys.PEOPLE_NO_NEWS_GOOD_NEWS, Keys.ARQUITECTURAS_IMPL_MODULITHS, Keys.PRINCIPIOS_SOC, Keys.VERSIONAMIENTO_DOCUMENT_ARQUITECTURE)
        .addMoreReferences('https://medium.com/@pudarimadhavi99/10-secrets-to-making-rock-solid-architectural-decisions-as-a-senior-developer-5f45e97fe69f')
    ],
    [Keys.SYSTEM_DESIGN_SYSTEM_TYPES_I, new Referencia('https://medium.com/@bugfreeai/understanding-system-design-interview-types-a-strategic-guide-for-2025-320af44efc8b', 'Tipos generales de sistemas I', SYSTEM_DESIGN_KEY, 'Tipos de sistemas I', '2025/06/08', '2026/07/11')
        .addRelatedItems(Keys.HARDWARE_ESCALAMIENTO, Keys.PERSISTENCY_ADVANCED_SCALING_DB, Keys.MICROSERVICES_ADVANCED_CACHE_FAILS, Keys.PERSISTENCY_ADVANCED_CONSISTENCY, Keys.PERSISTENCY_ADVANCED_WAL, Keys.NUBE_CAP_TEOREMA, Keys.PERSISTENCY_ACID, Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS, Keys.PARADIGMAS_PARADIGMA_DATOS, Keys.PERSISTENCY_INTERMEDIATE_INDICES, Keys.ANALISIS_DATA_DATA_STORING)
        .addMoreReferences('https://bugfree.ai/collection/system-design-top')
    ],
    [Keys.SYSTEM_DESIGN_SYSTEM_TYPES_II, new Referencia('https://www.designgurus.io/blog/system-design-decision-tree', 'Tipos generales de sistemas II', SYSTEM_DESIGN_KEY, 'Tipos de sistemas II', '2026/07/11')
        .addRelatedItems(Keys.MICROSERVICES_PUSH_POLL, Keys.APIS_WEB_HOOK_VS_SOCKET_VS_SSE, Keys.NUBE_LATENCY, Keys.PERSISTENCY_ADVANCED_CONSISTENCY_EVENTUAL, Keys.ANALISIS_DATA_STREAMING_VS_MESSAGING, Keys.SECURITY_ATTACK_CONDICION_CARRERA_TOCTOU, Keys.PERSISTENCY_ACID, Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRACING)
        .addMoreReferences('https://medium.com/@saquibdev/how-to-prepare-for-system-design-interview-31fa1753379f')
    ],
    [Keys.SYSTEM_DESIGN_SCALING_WRITES, new Referencia('https://medium.com/@priyasrivastava18official/system-design-pattern-scaling-writes-how-big-tech-handles-billions-of-writes-per-second-60c92d0374f2', 'Diseño de sistemas, escritura', SYSTEM_DESIGN_KEY, 'Escalar la escritura', '2025/11/17')
        .addRelatedItems(Keys.ANALISIS_DATA_STREAMING_VS_MESSAGING, Keys.PERSISTENCY_ADVANCED_SCALING_DB, Keys.ARQUITECTURAS_MISTAKES_II, Keys.EJECUCION_BLOCKING_AND_NO_BLOCKING, Keys.ANALISIS_DATA_GOLDEN_RECORD, Keys.PERSISTENCY_ADVANCED_CONSISTENCY, Keys.NUBE_PACELC, Keys.ANALISIS_DATA_OLAP_OLTP, Keys.PERSISTENCY_DB_TYPES, Keys.PERSISTENCY_ADVANCED_WAL, Keys.PERSISTENCY_INTERMEDIATE_INDICES, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN)
        .addMoreReferences('https://medium.com/@priyasrivastava18official/system-design-pattern-scaling-reads-reads-are-the-silent-killers-of-performance-heres-the-c0a74ec46646')
    ],
    [Keys.SYSTEM_DESIGN_CONTENTION, new Referencia('https://medium.com/@priyasrivastava18official/system-design-patterns-the-essential-guide-to-managing-contention-in-distributed-systems-d531b2f69dea', 'Diseño de sistemas, contención', SYSTEM_DESIGN_KEY, 'Contención y step process', '2026/01/15')
        .addRelatedItems(Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_LOCKING, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRANSACTIONS, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.SECURITY_ATTACK_CONDICION_CARRERA_TOCTOU, Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM, Keys.PERSISTENCY_ACID, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_LOCKING, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRANSACTIONS, Keys.APIS_RATE_LIMITING)
        .addMoreReferences('https://medium.com/@priyasrivastava18official/system-design-pattern-designing-reliable-multi-step-processes-in-distributed-systems-e22283c3ba30')
    ],
    [Keys.SYSTEM_DESIGN_FAILS_I, new Referencia('https://levelup.gitconnected.com/3-am-production-fires-the-12-patterns-that-keep-breaking-everything-5f64e11b1baf', 'Fallas en diseño de sistemas I', SYSTEM_DESIGN_KEY, 'Fallas comunes I', '2026/01/18')
        .addRelatedItems(Keys.PERSISTENCY_INTERMEDIATE_N_1_SELECTS, Keys.EJECUCION_MEMORY_AND_GARBAGE, Keys.PATRONES_ADVANCED_RESILIENCIA, Keys.EJECUCION_BLOCKING_AND_NO_BLOCKING, Keys.PERSISTENCY_ADVANCED_UNKNOWN_PROBLEMS_I, Keys.PARADIGMAS_REACTIVO, Keys.META_ESTRUCTURAS_LOGS, Keys.SECURITY_ATTACK_CONDICION_CARRERA_TOCTOU, Keys.PERSISTENCY_ADVANCED_LOCKING, Keys.CD_CI_CELL_BASED_ARQUITECTURE)
    ],
    [Keys.SYSTEM_DESIGN_FAILS_II, new Referencia('https://levelup.gitconnected.com/what-5-famous-outages-taught-me-about-system-design-85f6b57b00b6', 'Fallas en diseño de sistemas II', SYSTEM_DESIGN_KEY, 'Fallas comunes II', '2026/07/22')
        .addRelatedItems(Keys.CONOCIMIENTOS_EMPIRICOS_BREAKING_PRODUCTION_LESSONS, Keys.PEOPLE_POST_MORTEM, Keys.MICROSERVICES_ESENTIAL_COMPONENTS, Keys.NUBE_DNS)
        .addMoreReferences('https://aws.amazon.com/es/message/11201/')
    ],
    [Keys.SYSTEM_DESIGN_FAILS_III, new Referencia('https://www.linkedin.com/posts/do-you-know-the-7-types-of-system-failures-share-7521418803973603330-5Lq0/', 'Fallas en diseño de sistemas III', SYSTEM_DESIGN_KEY, 'Fallas comunes III', '2026/10/31')
        .addRelatedItems(Keys.MICROSERVICES_ADVANCED_CACHE_FAILS, Keys.OBSERVABILIDAD_COMMON_METRICS_I, Keys.EJECUCION_DEAD_LOCKS, Keys.EJECUCION_MEMORY_AND_GARBAGE, Keys.EJECUCION_CACHE_EVICTION, Keys.MICROSERVICES_ADVANCED_SPLIT_BRAIN, Keys.TESTING_ADVANCED_CORNER_AND_EDGE_CASE, Keys.PATRONES_ADVANCED_DISTRIBUTED_SYSTEMS)
        .addMoreReferences('https://read.bytesizeddesign.com/p/understanding-retry-storms-what-they')
    ],
    [Keys.SYSTEM_DESIGN_DATABASE_WITHOUT_LOGIC, new Referencia('https://martinfowler.com/articles/dblogic.html', '¿ Bases de datos, sin logica ?', SYSTEM_DESIGN_KEY, '¿ Logica en la DB ?', '2026/01/31')
        .addRelatedItems(Keys.PERSISTENCY_ADVANCED_SQL_ENGINE_ANATOMY, Keys.PARADIGMAS_PARADIGMA_DATOS, Keys.ARQUITECTURAS_IMPL_CAPAS, Keys.REQUISITOS_TRADE_OFF, Keys.EJECUCION_MEMORY_PROFILING, Keys.POO_DESIGN_BY_CONTRACT, Keys.PERSISTENCY_INTERMEDIATE_SQL_NO_SQL, Keys.BUENAS_PRACTICAS_COMPLEJIDAD_COGNITIVA, Keys.PRINCIPIOS_DRY, Keys.PERSISTENCY_INTERMEDIATE_DATA_BASE_OBJECTS, Keys.POO_PILARES, Keys.SMELL_CODES_DESGLOSE, Keys.PERSISTENCY_INTERMEDIATE_SCHEMAS, Keys.PERSISTENCY_ADVANCED_MIGRATIONS, Keys.ESTRATEGIAS_DESARROLLO_TDD, Keys.PERSISTENCY_INTERMEDIATE_ORM, Keys.ANALISIS_DATA_TURING_COMPLETE, Keys.PARADIGMAS_IMPERATIVO)
        .addMoreReferences('https://rmhw.medium.com/business-logic-versus-data-logic-9e4be45d7007', 'https://www.percona.com/blog/should-you-keep-your-business-logic-in-your-database/', 'https://enterprisecraftsmanship.com/posts/is-sql-good-place-for-business-logic/')
    ],
    [Keys.SYSTEM_DESIGN_RESILIENCE, new Referencia('https://codefarm0.medium.com/resilience-patterns-in-distributed-systems-bc847ee2533c', 'Resiliencia en sistemas distribuidos', SYSTEM_DESIGN_KEY, 'Resiliencia ', '2026/03/22')
        .addRelatedItems(Keys.PATRONES_ADVANCED_RESILIENCIA, Keys.CD_CI_FAILOVER, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.APIS_RATE_LIMITING, Keys.PATRONES_ADVANCED_DISTRIBUTED_SYSTEMS, Keys.CD_CI_CELL_BASED_ARQUITECTURE)
        .addMoreReferences('https://medium.com/@mhd.umair/building-resilient-systems-designing-for-self-healing-in-application-development-564a40abb095')
    ],
    [Keys.SYSTEM_DESIGN_MOTOR_DE_REGLAS, new Referencia('https://martinfowler.com/bliki/RulesEngine.html', 'Motor de reglas', SYSTEM_DESIGN_KEY, 'Motor de reglas', '2026/06/22')
        .addRelatedItems(Keys.CALIDAD_IF_ELSE, Keys.PATRONES_GOF, Keys.PARADIGMAS_IMPERATIVO)
        .addMoreReferences('https://www.sydle.com/es/blog/motor-de-reglas-676052617f855b3bdcf7591e', 'https://refactoring.guru/es/design-patterns/chain-of-responsibility')
    ]
]);

export const ARQUITECTURAS_KEY = 'Arquitecturas';
export const ARQUITECTURAS_REF = new Map<string, Referencia>([
    [Keys.ARQUITECTURAS_DEFINICION, new Referencia('https://www.gluo.mx/blog/arquitectura-de-software-que-es-y-que-tipos-hay', '¿ Que es una arquitectura ?', ARQUITECTURAS_KEY, 'Definición', '2021/01/09', '2024/06/17')],
    [Keys.ARQUITECTURAS_ETAPAS_ROLES, new Referencia('https://sg.com.mx/revista/27/arquitectura-software', 'Etapas & Roles', ARQUITECTURAS_KEY, 'Etapas & Roles', '2022/06/16', '2025/04/13')
        .addRelatedItems(Keys.REQUISITOS_REQUIREMENTS_ENGINEERING, Keys.VERSIONAMIENTO_DOCUMENT_ARQUITECTURE, Keys.VERSIONAMIENTO_DOCUMENTATION)
    ],
    [Keys.ARQUITECTURAS_IMPORTANT_CONCEPTS, new Referencia('https://www.freecodecamp.org/news/an-introduction-to-software-architecture-patterns/', 'Conceptos de Arquitecturas', ARQUITECTURAS_KEY, 'Conceptos', '2022/11/20', '2025/03/06')],
    [Keys.ARQUITECTURAS_PRINCIPLES, new Referencia('https://www.genbeta.com/desarrollo/principios-de-una-arquitectura-limpia-mantenible-y-testeable', 'Principios de las arquitecturas', ARQUITECTURAS_KEY, 'Principios', '2023/12/17', '2025/08/18')
        .addRelatedItems(Keys.POO_COUPLING_AND_COHESION, Keys.ANALISIS_COHESERS_DECOUPLERS, Keys.PRINCIPIOS_SOLID)
    ],
    [Keys.ARQUITECTURAS_CLEAN, new Referencia('https://medium.com/@diego.coder/introducci%C3%B3n-a-las-clean-architectures-723fe9fe17fa', 'Arquitecturas Limpias', ARQUITECTURAS_KEY, 'Limpias', '2022/03/06', '2026/09/12')
        .addRelatedItems(Keys.REQUISITOS_BUSINESS_VALUE, Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.PRINCIPIOS_CQS, Keys.FRAMEWORKS_IOD)
        .addMoreReferences('https://blog.scalablebackend.com/understand-the-theory-behind-clean-architecture')
    ],
    [Keys.ARQUITECTURAS_EXPERIMENTATION, new Referencia('https://www.infoq.com/articles/architecture-experimentation/', 'Minima Arquitectura Viable', ARQUITECTURAS_KEY, 'MVA', '2025/01/12')
        .addRelatedItems(Keys.ANALISIS_DATA_MVP, Keys.CD_CI_DEPLOYMENT_PATTERNS, Keys.NEURO_MARKETING_WHAT_IS)
    ],
    [Keys.ARQUITECTURAS_HOW_TO_CHOOSE_IT, new Referencia('https://appmaster.io/es/blog/como-elegir-la-arquitectura-de-software', '¿ Como escoger una Arquitectura ?', ARQUITECTURAS_KEY, '¿ Como Escogerla ?', '2025/03/25', '2026/04/01')
        .addRelatedItems(Keys.HARDWARE_ESCALAMIENTO, Keys.MICROSERVICES_FUNDAMENTALS, Keys.NUBE_NATIVE)
        .addMoreReferences('https://www.linkedin.com/feed/update/urn:li:activity:7444707812565409792/')
    ],
    [Keys.ARQUITECTURAS_WHY_CLEAN, new Referencia('https://medium.com/unil-ci-software-engineering/why-clean-architecture-b84be50ea80d', '¿ Porque una Arquitectura Limpia ?', ARQUITECTURAS_KEY, '¿ Porque ?', '2025/04/13')
        .addRelatedItems(Keys.POO_COUPLING_COMPONENTS, Keys.META_ESTRUCTURAS_SISTEMAS_COMPLEJOS, Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS, Keys.POO_POLIMORFISMO, Keys.PRINCIPIOS_SOLID, Keys.ESTRATEGIAS_DESARROLLO_DDD)
    ],
    [Keys.ARQUITECTURAS_MISTAKES_I, new Referencia('https://medium.com/@vndpal/7-architecture-mistakes-even-senior-engineers-make-and-how-to-fix-them-9f4086d487da', 'Errores a evitar', ARQUITECTURAS_KEY, 'Errores I', '2025/08/18')
        .addRelatedItems(Keys.MALAS_PRACTICAS_OVER_ENGINEERING, Keys.PRINCIPIOS_KISS, Keys.MALAS_PRACTICAS_DEATH_BY_MICROSERVICES, Keys.OBSERVABILIDAD_OBSERVABILITY, Keys.VERSIONAMIENTO_DOCUMENTATION, Keys.CONOCIMIENTOS_EMPIRICOS_CODE_MAINTAINER)
    ],
    [Keys.ARQUITECTURAS_MISTAKES_II, new Referencia('https://medium.com/@maahisoft20/10-deadly-sins-of-system-architecture-that-will-haunt-you-at-scale-841dabe54a44', 'Errores de arquitectura que emergen al escalar', ARQUITECTURAS_KEY, 'Errores II', '2025/10/08')
        .addRelatedItems(Keys.TESTING_ADVANCED_CHARGE, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_MONOLITH, Keys.PERSISTENCY_ADVANCED_CONSISTENCY_EVENTUAL, Keys.PERSISTENCY_ADVANCED_UNKNOWN_PROBLEMS_I, Keys.CD_CI_STATELESS_STATEFUL, Keys.CD_CI_FAILOVER, Keys.PATRONES_ADVANCED_RESILIENCIA, Keys.PEOPLE_PEOPLE_PROCESS_TECNOLOGY)
    ],
    [Keys.ARQUITECTURAS_DECISIONS, new Referencia('https://architectelevator.com/architecture/important-decisions/', 'Toma de decisiones sobre la arquitectura', ARQUITECTURAS_KEY, 'Decisiones', '2026/06/07')
        .addRelatedItems(Keys.TESTING_ADVANCED_ARCH_UNIT)
        .addMoreReferences('https://www.timsommer.be/deferring-decisions-in-evolutionary-architecture/', 'https://www.infoq.com/articles/fitness-functions-architecture/')
    ]
]);

export const ARQUITECTURAS_IMPL_KEY = 'Arquitecturas-impl';
export const ARQUITECTURAS_IMPL_REF = new Map<string, Referencia>([
    [Keys.ARQUITECTURAS_IMPL_CAPAS, new Referencia('https://learn.microsoft.com/es-es/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures', 'Arquitectura a Capas', ARQUITECTURAS_IMPL_KEY, 'Capas', '2025/01/12', '2026/08/22')
        .addRelatedItems(Keys.PATRONES_ADVANCED_PERSISTENCE_PATTERNS)
        .addMoreReferences('https://federicomete.medium.com/part-ii-architecture-styles-219a4f159e51')
    ],
    [Keys.ARQUITECTURAS_IMPL_CLIENTE_SERVIDOR, new Referencia('https://desarrolloweb.com/articulos/arquitectura-cliente-servidor.html', 'Arquitectura Cliente-Servidor', ARQUITECTURAS_IMPL_KEY, 'Cliente Servidor', '2021/01/09')],
    [Keys.ARQUITECTURAS_IMPL_HEXAGONAL, new Referencia('https://medium.com/@edusalguero/arquitectura-hexagonal-59834bb44b7f', 'Hexagonal', ARQUITECTURAS_IMPL_KEY, 'Hexagonal', '2021/01/09', '2024/11/24')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_DDD)
    ],
    [Keys.ARQUITECTURAS_IMPL_NO_HEXAGONAL, new Referencia('https://javiervelezreyes.com/articulos/recortes/opinion/ni-nueva-ni-arquitectura-ni-hexagonal/', 'Ni Nueva, Ni Hexagonal', ARQUITECTURAS_IMPL_KEY, 'Ni Nueva, Ni hexagonal', '2022/03/27', '2026/01/31')
        .addRelatedItems(Keys.ANALISIS_COHESERS_DECOUPLERS)
        .addMoreReferences('https://www.thoughtworks.com/insights/blog/architecture/demystify-software-architecture-patterns')
    ],
    [Keys.ARQUITECTURAS_IMPL_MVC, new Referencia('https://developer.mozilla.org/es/docs/Glossary/MVC', 'Modelo-Vista-Controlador', ARQUITECTURAS_IMPL_KEY, 'MVC', '2025/03/06')],
    [Keys.ARQUITECTURAS_IMPL_MVP_MVC, new Referencia('https://keepcoding.io/blog/que-es-mvc-mvp-y-mvvm-en-android/', 'Modelo-Vista-Presentador', ARQUITECTURAS_IMPL_KEY, 'MVP', '2022/03/21', '2024/06/17')
        .addRelatedItems(Keys.META_CARACTERISTICAS_BOILER_PLATE)
    ],
    [Keys.ARQUITECTURAS_IMPL_MONOLITOS, new Referencia('https://www.paradigmadigital.com/techbiz/microservicios-vs-microlitos-vs-monolitos-ventajas-desventajas/', 'Monolitos VS Microservicios', ARQUITECTURAS_IMPL_KEY, 'Monolitos', '2021/09/05')],
    [Keys.ARQUITECTURAS_IMPL_MODULITHS, new Referencia('https://levelup.gitconnected.com/architecture-style-modulith-vs-microservices-90c7c75713db', 'Monolitos Modulares', ARQUITECTURAS_IMPL_KEY, 'Monolitos Modulares', '2024/02/02', '2025/07/13')
        .addRelatedItems(Keys.MICROSERVICES_ARQUITECTURAS, Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE, Keys.POO_DESIGN_BY_CONTRACT)
        .addMoreReferences('https://medium.com/mr-plan-publication/modular-monoliths-software-architecture-part-4-3cc7fa376e58')
    ],
    [Keys.ARQUITECTURAS_IMPL_DESCOMPOSICION_MODULAR, new Referencia('https://ittgweb.wordpress.com/2016/05/29/descomposicion-modular/', 'Descomposición Modular', ARQUITECTURAS_IMPL_KEY, 'Descomposición', '2024/05/25')],
    [Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, new Referencia('https://medium.com/@alxkm/java-event-driven-architecture-dc456d324ba5', 'Basada en Eventos', ARQUITECTURAS_IMPL_KEY, 'EDA', '2024/06/17')
        .addRelatedItems(Keys.OBSERVABILIDAD_OBSERVABILITY)
    ],
    [Keys.ARQUITECTURAS_IMPL_SERVERLESS, new Referencia('https://designgurus.substack.com/p/50-system-design-concepts-for-beginners', 'Sin servidor', ARQUITECTURAS_IMPL_KEY, 'Serverless', '2025/09/05')
        .addRelatedItems(Keys.MICROSERVICES_EVENTS_VS_REQUEST_RESPONSE, Keys.META_ESTRUCTURAS_FUNCIONES_LAMBDA, Keys.NUBE_IAAS_PAAS_SAAS, Keys.APIS_GATEWAY, Keys.APIS_WEB_HOOK_VS_SOCKET_VS_SSE, Keys.CD_CI_STATELESS_STATEFUL)
        .addMoreReferences('https://aws.amazon.com/es/blogs/compute/streamlining-aws-serverless-workflows-from-aws-lambda-orchestration-to-aws-step-functions/')
    ],
    [Keys.ARQUITECTURAS_IMPL_PATRONES_I, new Referencia('https://medium.com/@maniakhitoccori/los-10-patrones-comunes-de-arquitectura-de-software-d8b9047edf0b', 'Patrones Arquitectonicos I', ARQUITECTURAS_IMPL_KEY, 'Patrones Arquitectonicos I', '2023/12/17', '2026/07/31')
        .addRelatedItems(Keys.MICROSERVICES_ARQUITECTURAS, Keys.APIS_REST_VS_MESSAGING, Keys.ANALISIS_DOMAIN_EVENTS, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS)
        .addMoreReferences('https://medium.com/@sweetondonie/master-replica-leader-follower-the-architecture-of-coordination-b8feeeaf1229')
    ],
    [Keys.ARQUITECTURAS_IMPL_PATRONES_II, new Referencia('https://levelup.gitconnected.com/architecture-design-patterns-every-senior-developer-must-know-part-2-0409ec13f8c2', 'Patrones Arquitectonicos II', ARQUITECTURAS_IMPL_KEY, 'Patrones Arquitectonicos II', '2025/10/12')
        .addRelatedItems(Keys.ANALISIS_DATA_BATCH_VS_STREAM, Keys.PATRONES_ADVANCED_SAGA, Keys.BUILD_INSTRUMENTS, Keys.CD_CI_FAILOVER, Keys.ANALISIS_LIGHT_EVENTS_VS_RICH_EVENTS, Keys.NUBE_PACELC, Keys.PERSISTENCY_ADVANCED_CONSISTENCY)
        .addMoreReferences('https://dev.to/jaiminbariya/understanding-quorum-based-approaches-in-distributed-systems-jaimin-bariya-5h1b/')
    ],
    [Keys.ARQUITECTURAS_IMPL_STYLES_I, new Referencia('https://blog.bytebytego.com/p/ep68-top-architectural-styles?open=false#%C2%A7top-architectural-styles', 'Estilos de Arquitecturas I', ARQUITECTURAS_IMPL_KEY, 'Estilos & Patrones I', '2023/08/11', '2025/04/01')
        .addRelatedItems(Keys.POO_PILARES, Keys.MICROSERVICES_ARQUITECTURAS, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS)
        .addMoreReferences('https://hdnmetatech.com/news/our-press/detail/introduction-to-architecture-styles-and-patterns-as-a-blueprint-for-designing-a-system')
    ],
    [Keys.ARQUITECTURAS_IMPL_STYLES_II, new Referencia('https://blog.bytebytego.com/p/ep68-top-architectural-styles?open=false#%C2%A7top-architectural-styles', 'Estilos de Arquitecturas II', ARQUITECTURAS_IMPL_KEY, 'Estilos & Patrones II', '2023/08/11', '2025/04/01')
        .addRelatedItems(Keys.ANALISIS_DATA_ARQUITECTURE_PATTERNS, Keys.ANALISIS_DOMAIN_EVENTS)
        .addMoreReferences('https://hdnmetatech.com/news/our-press/detail/introduction-to-architecture-styles-and-patterns-as-a-blueprint-for-designing-a-system')
    ]
]);

export const BUENAS_PRACTICAS_KEY = 'Buenas-Practicas';
export const BUENAS_PRACTICAS_REF = new Map<string, Referencia>([
    [Keys.BUENAS_PRACTICAS_BUENAS_PRACTICAS_I, new Referencia('https://mtpinternational.mx/cuales-son-las-mejores-practicas-del-desarrollo-de-software/', 'Buenas practicas I', BUENAS_PRACTICAS_KEY, 'Buenas Practicas I', '2025/10/11', '2026/03/21')
        .addRelatedItems(Keys.METODOLOGIAS_AGILES)
        .addMoreReferences('https://blog.stackademic.com/dont-just-code-the-15-essential-practices-senior-developers-want-you-to-learn-now-84246fb2f6ed')
    ],
    [Keys.BUENAS_PRACTICAS_BUENAS_PRACTICAS_II, new Referencia('https://sg.com.mx/revista/mejores-pr%C3%A1cticas-para-el-desarrollo-software', 'Buenas practicas II', BUENAS_PRACTICAS_KEY, 'Buenas Practicas II', '2021/01/10', '2026/03/21')
        .addRelatedItems(Keys.ANALISIS_MODEL_DOMAIN)
        .addMoreReferences('https://velneo.es/15-buenas-practicas-proyectos-desarrollo-software/')
    ],
    [Keys.BUENAS_PRACTICAS_DEMETER, new Referencia('https://www.adictosaltrabajo.com/2015/07/24/ley-de-demeter/', 'Ley de Demeter', BUENAS_PRACTICAS_KEY, 'Ley de Demeter', '2021/01/19')],
    [Keys.BUENAS_PRACTICAS_COMPLEJIDAD, new Referencia('https://mpijierro.medium.com/complejidad-ciclom%C3%A1tica-y-como-reducirla-7374c215f666', 'Complejidad Ciclomatica', BUENAS_PRACTICAS_KEY, 'Complejidad', '2021/05/23')],
    [Keys.BUENAS_PRACTICAS_LOGGING, new Referencia('https://itnext.io/logger-or-debugger-which-one-to-choose-3f6a72200b15', 'Logging VS Debugging', BUENAS_PRACTICAS_KEY, 'Logs VS Debug', '2021/04/17', '2026/11/15')
        .addMoreReferences(Keys.TESTING_BUG, Keys.META_ESTRUCTURAS_LOGS, Keys.OBSERVABILIDAD_OBSERVABILITY)
        .addMoreReferences('https://www.linkedin.com/posts/alexandre-zajac_the-7-levels-of-debugging-btw-my-system-share-7523783168865239040-Fg0U/')
    ],
    [Keys.BUENAS_PRACTICAS_DEBUGGING, new Referencia('https://www.freecodecamp.org/news/what-is-debugging-how-to-debug-code/', 'Como Depurar', BUENAS_PRACTICAS_KEY, 'Debugging', '2022/03/21', '2025/02/23')],
    [Keys.BUENAS_PRACTICAS_LEY_DE_KERNIGHAN, new Referencia('https://lawsofsoftwareengineering.com/laws/kernighans-law/', 'Ley de Kernighans', BUENAS_PRACTICAS_KEY, 'Ley de Kernighans', '2026/10/30')
        .addRelatedItems(Keys.PRINCIPIOS_KISS, Keys.VERSIONAMIENTO_DOCUMENTATION)
    ],
    [Keys.BUENAS_PRACTICAS_COMPLEJIDAD_COGNITIVA, new Referencia('https://enmilocalfunciona.io/complejidad-cognitiva/', 'Complejidad Cognitiva', BUENAS_PRACTICAS_KEY, 'Complejidad Cognitiva', '2021/08/08')],
    [Keys.BUENAS_PRACTICAS_COMPLEJIDAD_ALGORITMICA, new Referencia('https://medium.com/@joseguillermo_/qu%C3%A9-es-la-complejidad-algor%C3%ADtmica-y-con-qu%C3%A9-se-come-2638e7fd9e8c', 'Complejidad Algoritmica', BUENAS_PRACTICAS_KEY, 'Complejidad Algoritmica', '2021/11/18')],
    [Keys.BUENAS_PRACTICAS_NAMING_CONVENTION, new Referencia('https://www.pluralsight.com/resources/blog/software-development/programming-naming-conventions-explained', 'Convenciones de nombramiento', BUENAS_PRACTICAS_KEY, 'Nomenclatura', '2021/11/29', '2025/04/05')],
    [Keys.BUENAS_PRACTICAS_STATIC_CODE_ANALYSIS, new Referencia('https://www.checkpoint.com/es/cyber-hub/cloud-security/what-is-static-code-analysis/', 'Analisis de código estatico', BUENAS_PRACTICAS_KEY, 'Analisis de código I', '2023/12/17', '2025/10/11')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_SDLC, Keys.SMELL_CODES_SMELLS_CODES, Keys.SECURITY_CVE)
        .addMoreReferences('https://www.welivesecurity.com/la-es/2021/01/18/analisis-estatico-codigo-fuente-orientado-a-seguridad/')
    ],
    [Keys.BUENAS_PRACTICAS_DYNAMIC_CODE_ANALYSIS, new Referencia('https://www.checkpoint.com/es/cyber-hub/cloud-security/what-is-dynamic-code-analysis/', 'Analisis de código dinamico', BUENAS_PRACTICAS_KEY, 'Analisis de código II', '2025/10/11')
        .addRelatedItems(Keys.TESTING_ADVANCED_CAJA_NEGRA_CAJA_BLANCA)
        .addMoreReferences('https://about.gitlab.com/es/topics/devsecops/sast-vs-dast/')
    ],
    [Keys.BUENAS_PRACTICAS_GUARD_CLAUSES, new Referencia('https://artansoft.com/2017/01/guard-clauses-definicion-beneficios/', 'Guard clauses', BUENAS_PRACTICAS_KEY, 'Guard Clauses', '2022/11/07')],
    [Keys.BUENAS_PRACTICAS_SEMANTIC_CONSTRUCTORS, new Referencia('https://medium.com/all-you-need-is-clean-code/constructores-sem%C3%A1nticos-ae7ac70b23aa', 'Constructores Semanticos', BUENAS_PRACTICAS_KEY, 'Constructores Semanticos', '2022/11/07')],
    [Keys.BUENAS_PRACTICAS_EXCEPTIONS, new Referencia('https://javachallengers.com/mistakes-when-using-exceptions/', 'Manejo de Excepciones', BUENAS_PRACTICAS_KEY, 'Manejo de Excepciones', '2023/03/09', '2025/12/16')
        .addRelatedItems(Keys.BUILD_ERRORS_AND_EXCEPTIONS, Keys.META_CARACTERISTICAS_EXCEPTIONS, Keys.OBSERVABILIDAD_MONITORING, Keys.APIS_ERRORS, Keys.OBSERVABILIDAD_OBSERVABILITY, Keys.PATRONES_ADVANCED_RESILIENCIA)
        .addMoreReferences('https://medium.com/@csvaibhavpasrija/838292f305fd')
    ],
    [Keys.BUENAS_PRACTICAS_GOOD_HABITS_I, new Referencia('https://vadimkravcenko.com/shorts/habits-of-great-software-engineers/', 'Buenos habitos de un desarrollador I', BUENAS_PRACTICAS_KEY, 'Buenos habitos I', '2023/12/17', '2026/08/16')
        .addRelatedItems(Keys.REQUISITOS_PRAGMATIC_ENGINEER, Keys.PEOPLE_PRODUCT_CHALLENGES)
    ],
    [Keys.BUENAS_PRACTICAS_GOOD_HABITS_II, new Referencia('https://medium.com/skillstuff/7-small-coding-decisions-that-prevent-expensive-production-bugs-512c3dbedc5b', 'Buenos habitos de un desarrollador II', BUENAS_PRACTICAS_KEY, 'Buenos habitos II', '2026/08/16')
        .addRelatedItems(Keys.TESTING_BUG, Keys.META_CARACTERISTICAS_ASSERTS, Keys.POO_DESIGN_BY_CONTRACT_PARTS, Keys.MICROSERVICES_ADVANCED_IDEMPOTENCY_II, Keys.PERSISTENCY_CONSTRAINTS, Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM, Keys.SYSTEM_DESIGN_RESILIENCE, Keys.ANALISIS_DATA_GOLDEN_RECORD)
    ],
    [Keys.BUENAS_PRACTICAS_GOOD_HABITS_III, new Referencia('https://medium.com/@rkdixit3/8-coding-patterns-that-turn-good-code-into-good-architecture-0986c4ac0712/', 'Buenos habitos de un desarrollador III', BUENAS_PRACTICAS_KEY, 'Buenos habitos III', '2026/09/04')
        .addRelatedItems(Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS, Keys.ANALISIS_MODEL_DOMAIN, Keys.ANALISIS_BOUNDED_CONTEXT, Keys.ARQUITECTURAS_IMPL_HEXAGONAL, Keys.PRINCIPIOS_CQS, Keys.ANALISIS_EXCEPTION_DESIGN, Keys.POO_DESIGN_BY_CONTRACT, Keys.APIS_ERRORS, Keys.PRINCIPIOS_KISS, Keys.CALIDAD_IF_ELSE, Keys.SYSTEM_THINKING_II, Keys.PERSISTENCY_ADVANCED_MIGRATIONS, Keys.VERSIONAMIENTO_EVOLUTION_SCHEMA_AND_SCHEMA_REGISTRY, Keys.PATRONES_ADVANCED_STRANGLER_FIG, Keys.ANALISIS_STRATEGIC_DESIGN)
    ],
    [Keys.BUENAS_PRACTICAS_FUNCTIONS, new Referencia('https://medium.com/@akineralkan/clean-code-notes-chapter-3-functions-de4a30191300', 'Buenas practicas, Funciones', BUENAS_PRACTICAS_KEY, 'Funciones', '2024/10/18', '2026/07/27')
        .addRelatedItems(Keys.PATRONES_ADVANCED_CQRS, Keys.CALIDAD_CLEAN_CODE, Keys.PRINCIPIOS_SOLID, Keys.ANALISIS_EXCEPTION_DESIGN)
        .addMoreReferences('https://medium.com/swlh/clean-code-writing-functions-or-methods-4e6e53ff4ac2')
    ],
    [Keys.BUENAS_PRACTICAS_AGGREGATES, new Referencia('https://www.kranio.io/blog/de-bueno-a-excelente-en-ddd-entendiendo-aggregates-y-aggregate-roots-en-domain-driven-design---3-10', 'Aggregates y Aggregate Roots', BUENAS_PRACTICAS_KEY, 'Agregados', '2025/04/20')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.META_ESTRUCTURAS_VALUE_OBJECTS, Keys.POO_DESIGN_BY_CONTRACT_PARTS, Keys.ANALISIS_COHESERS_DECOUPLERS)
    ],
    [Keys.BUENAS_PRACTICAS_INDIRECTION, new Referencia('https://medium.com/@nmckinnonblog/indirection-fba1857630e2', 'Indirección', BUENAS_PRACTICAS_KEY, 'Indirección', '2025/05/13')
        .addRelatedItems(Keys.PRINCIPIOS_SLAP, Keys.PATRONES_DESGLOSE_GRASP, Keys.HARDWARE_CLEAN_CODE_PERFORMANCE, Keys.POO_DESIGN_COUPLING)
    ],
    [Keys.BUENAS_PRACTICAS_RESULT_OBJECT, new Referencia('https://medium.com/@cummingsi1993/the-operation-result-pattern-a-simple-guide-fe10ff959080', 'Result Pattern & Result Object', BUENAS_PRACTICAS_KEY, 'Result Object/Pattern', '2026/02/03')
        .addRelatedItems(Keys.META_CARACTERISTICAS_EXCEPTIONS, Keys.PARADIGMAS_FUNCIONAL, Keys.POO_DESIGN_BY_CONTRACT_PARTS)
        .addMoreReferences('https://czioutas.com/blog/result-object/')
    ]
]);

export const CALIDAD_KEY = 'Calidad';
export const CALIDAD_REF = new Map<string, Referencia>([
    [Keys.CALIDAD_METRICS_SOFTWARE, new Referencia('https://www.computerweekly.com/es/consejo/23-metricas-de-desarrollo-de-software-que-monitorear-hoy', 'Metricas del Software', CALIDAD_KEY, 'Metricas I', '2021/07/24')],
    [Keys.CALIDAD_METRICS_CODE, new Referencia('https://blog.desafiolatam.com/metricas-de-calidad-de-software', 'Metricas del codigo', CALIDAD_KEY, 'Metricas II', '2021/07/24')],
    [Keys.CALIDAD_CLEAN_CODE, new Referencia('https://medium.com/@tijuhasz/in-one-of-the-most-groundbreaking-practical-books-on-software-development-clean-code-right-in-3ef3006c68f2', 'Clean Code & Code Rot', CALIDAD_KEY, 'Clean Code', '2026/07/28')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_FUNCTIONS)
        .addMoreReferences('https://medium.com/@paulotaylor/code-quality-measurement-wtfs-minute-774225fb7394', 'https://www.goodreads.com/quotes/4440041-ward-s-principle-you-know-you-are-working-on-clean-code')
    ],
    [Keys.CALIDAD_MANIFEST_CRAFTMANSHIP, new Referencia('https://manifesto.softwarecraftsmanship.org/#/es', 'Artesanos de software', CALIDAD_KEY, 'Artesanos', '2021/07/19')
        .addRelatedItems(Keys.AGILES_MANIFEST_AGIL)
    ],
    [Keys.CALIDAD_COST_QUALITY_I, new Referencia('https://blog.softexpert.com/es/cuales-son-los-costos-de-la-calidad', 'Costo de la calidad I', CALIDAD_KEY, 'Costo de la calidad I', '2022/04/07')
        .addRelatedItems(Keys.SYSTEM_DESIGN_FAILS_I)
    ],
    [Keys.CALIDAD_COST_QUALITY_II, new Referencia('https://fyccorp.com/10-grandes-errores-de-software/', 'Costo de la calidad II', CALIDAD_KEY, 'Costo de la calidad II', '2026/08/01')
        .addRelatedItems(Keys.SYSTEM_DESIGN_FAILS_II)
        .addMoreReferences('https://qawerk.es/blog/errores-de-programacion-que-cuestan-vidas-tiempo-y-dinero/', 'https://javiergarzas.com/2013/05/top-7-de-errores-informaticos.html')
    ],
    [Keys.CALIDAD_QUALITY_GATES, new Referencia('https://docs.sonarqube.org/latest/user-guide/quality-gates/', 'Politicas de calidad', CALIDAD_KEY, 'Politicas de calidad', '2022/10/27')],
    [Keys.CALIDAD_QUALITY_METRICS, new Referencia('https://docs.sonarqube.org/latest/user-guide/metric-definitions/', 'Definición de Metricas', CALIDAD_KEY, 'Metricas de calidad', '2023/01/01')],
    [Keys.CALIDAD_CODE_REVIEWS, new Referencia('https://www.atlassian.com/blog/add-ons/code-review-best-practices', 'Revisiones de codigo', CALIDAD_KEY, 'Revisiones', '2023/01/01')],
    [Keys.CALIDAD_CODE_REVIEWS_ARCHITECTURE, new Referencia('https://medium.com/@vndpal/how-i-review-tech-architecture-as-a-senior-developer-for-better-results-aca52c80fbbe', 'Revisiones de arquitectura', CALIDAD_KEY, 'Revisiones de Arquitectura', '2026/09/26')
        .addRelatedItems(Keys.ARQUITECTURAS_DECISIONS, Keys.SYSTEM_DESIGN_FAILS_I, Keys.SYSTEM_DESIGN_III, Keys.EJECUCION_CACHE_AND_TYPES, Keys.CD_CI_FAILOVER, Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE, Keys.CD_CI_STATELESS_STATEFUL, Keys.SYSTEM_DESIGN_RESILIENCE, Keys.EJECUCION_CACHE_EVICTION)
        .addMoreReferences('https://medium.com/javarevisited/the-architecture-decisions-i-expect-a-staff-engineer-to-defend-ac4b530c843f')
    ],
    [Keys.CALIDAD_CODE_REVIEWS_IA, new Referencia('https://thilo-hermann.medium.com/the-agent-writes-10-000-lines-before-lunch-good-luck-reviewing-them-34aa69bf0db1', 'Revision y Generacion de código con IA', CALIDAD_KEY, 'Revisiones con IA', '2026/08/03')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_DEBUGGING, Keys.REQUISITOS_KPI_OKR, Keys.CD_CI_DEV_SEC_OPS)
        .addMoreReferences('https://redwerk.es/blog/revisiones-de-codigo-impulsadas-por-ia/')
    ],
    [Keys.CALIDAD_LINTING, new Referencia('https://www.freecodecamp.org/espanol/news/que-es-linting-y-eslint/', 'Linting', CALIDAD_KEY, 'Linting', '2021/11/05', '2024/12/26')],
    [Keys.CALIDAD_ANALYST_QA, new Referencia('https://ed.team/blog/que-es-y-que-hace-un-analista-qa', 'Analista de QA', CALIDAD_KEY, 'Analista de QA', '2023/08/29')],
    [Keys.CALIDAD_CODE_REVIEW_PYRAMID, new Referencia('https://www.morling.dev/blog/the-code-review-pyramid/', 'Piramide del CodeReview', CALIDAD_KEY, 'Piramide del Code Review', '2023/12/21')],
    [Keys.CALIDAD_DORA_SPACE_METRICS, new Referencia('https://echometerapp.com/es/dora-and-space-metrics/', 'Metricas DORA & SPACE', CALIDAD_KEY, 'DORA & SPACE', '2023/12/21')
        .addRelatedItems(Keys.CD_CI_DEV_OPS)
    ],
    [Keys.CALIDAD_CODING_PRINCIPLES, new Referencia('https://blog.bytebytego.com/p/ep97-10-good-coding-principles-to#%C2%A7good-coding-principles-to-improve-code-quality', 'Principios para una buena codificación', CALIDAD_KEY, 'Good Coding Principles', '2024/03/21')],
    [Keys.CALIDAD_CODE_ROT, new Referencia('https://betterprogramming.pub/code-rot-is-a-process-decision-d4b37cf1e26b', 'Control de la Degradación', CALIDAD_KEY, 'Degradación', '2024/05/01')],
    [Keys.CALIDAD_IF_ELSE, new Referencia('https://medium.com/@akintopbas96/refactoring-java-spring-boot-code-eliminating-if-else-statements-for-cleaner-extensible-logic-f1314cf9724e', 'Como Reducir los if/else', CALIDAD_KEY, 'Reducción de if/else', '2024/08/11', '2025/12/26')
        .addRelatedItems(Keys.REFACTORING_CLEAN_CODE, Keys.BUENAS_PRACTICAS_COMPLEJIDAD_COGNITIVA, Keys.BUENAS_PRACTICAS_GUARD_CLAUSES, Keys.PRINCIPIOS_SOLID)
        .addMoreReferences('https://blog.stackademic.com/junior-developers-use-if-else-senior-developers-use-these-java-design-patterns-instead-d8b3baabb367')
    ],
    [Keys.CALIDAD_ISO_IEC_25010, new Referencia('https://www.perforce.com/blog/qac/what-is-iso-25010', 'Quality Model - ISO 25010', CALIDAD_KEY, 'Quality Model', '2026/06/06')
        .addMoreReferences('https://helpware.com/blog/tech/iso-25010-enhancing-our-software-quality-management-process')
    ],
    [Keys.CALIDAD_ESTABILIDAD, new Referencia('https://velneo.com/blog/estabilidad-en-el-software/', 'Estabilidad en el software', CALIDAD_KEY, 'Estabilidad en el software', '2026/07/25')
        .addRelatedItems(Keys.REFACTORING_MANAGE_DEUDA_TECNICA, Keys.SECURITY_CIA, Keys.REQUISITOS_TRADE_OFF, Keys.TESTING_ADVANCED_DEFECT_RATE, Keys.CONOCIMIENTOS_EMPIRICOS_CODE_MAINTAINER, Keys.ESTRATEGIAS_DESARROLLO_SDLC, Keys.CD_CI_CI_CD, Keys.HARDWARE_DEGRADATION)
        .addMoreReferences('https://www.inesem.es/revistadigital/gestion-empresarial/eres-eficaz-eficiente-o-efectivo')
    ]
]);

export const COMPILACION_KEY = 'Compilacion';
export const COMPILACION_REF = new Map<string, Referencia>([
    [Keys.COMPILACION_COMPILACION, new Referencia('https://developer.mozilla.org/es/docs/Glossary/Compile', '¿ Que es compilar ?', COMPILACION_KEY, '¿ Que es Compilar ?', '2021/02/07', '2025/03/19')],
    [Keys.COMPILACION_NIVEL, new Referencia('https://desarrolloweb.com/articulos/2358.php', 'Niveles de compilación', COMPILACION_KEY, 'Niveles', '2021/02/07')],
    [Keys.COMPILACION_INTERPRETADOS, new Referencia('https://yosoy.dev/diferencia-entre-lenguajes-compilados-e-interpretados/', 'Tipos de lenguajes por ejecución', COMPILACION_KEY, 'Ejecución', '2021/02/07')],
    [Keys.COMPILACION_TRANSPILACION, new Referencia('https://ingenieriadesoftware.es/diferencia-transpilacion-compilacion/', '¿ Que es la transpilación ?', COMPILACION_KEY, 'Transpilación', '2021/02/07', '2025/02/09')
        .addRelatedItems(Keys.VERSIONAMIENTO_BACKWARD_AND_BREAKING_CHANGES)
    ],
    [Keys.COMPILACION_GRAFOS, new Referencia('https://www.grapheverywhere.com/grafos-que-son-tipos-orden-y-herramientas-de-visualizacion/', 'Grafos', COMPILACION_KEY, 'Grafos', '2022/03/09')],
    [Keys.COMPILACION_AOT, new Referencia('https://www.ibm.com/docs/es/sdk-java-technology/8?topic=reference-aot-compiler', 'Compilación AOT', COMPILACION_KEY, 'Compilación anticipada', '2022/04/12', '2024/11/23')],
    [Keys.COMPILACION_TIPOS_LENGUAJE_PROPOSITO, new Referencia('https://ed.team/blog/como-se-clasifican-los-lenguajes-de-programacion', 'Tipos de lenguajes por proposito', COMPILACION_KEY, 'Proposito', '2023/11/09')],
    [Keys.COMPILACION_DETERMINISTIC_NON_DETERMINISTIC, new Referencia('https://www.geeksforgeeks.org/dsa/difference-between-deterministic-and-non-deterministic-algorithms/', 'Determinista & No Determinista', COMPILACION_KEY, 'Determinismo', '2026/07/12')
        .addRelatedItems(Keys.SECURITY_ENTROPIA_KEYS, Keys.TESTING_ADVANCED_SMELLS_CODES_II, Keys.TESTING_TYPES)
        .addMoreReferences('https://martinfowler.com/articles/nonDeterminism.html', 'https://www.flowhunt.io/es/glosario/deterministic-model/')
    ],
    [Keys.COMPILACION_AUTOMATAS, new Referencia('https://medium.com/@maniakhitoccori/qu%C3%A9-es-un-aut%C3%B3mata-fbf309138755', 'Automatas', COMPILACION_KEY, 'Automatas', '2024/02/19', '2026/07/12')
        .addRelatedItems(Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS)
        .addMoreReferences('https://cs.stackexchange.com/questions/22472/why-is-non-determinism-a-useful-concept')
    ],
    [Keys.COMPILACION_STRUCTURE_COMPILATOR, new Referencia('https://vicente-aguilera-perez.medium.com/estructura-general-de-un-compilador-df97892f91c3', 'Estructura de un compilador I', COMPILACION_KEY, 'Compilador I', '2024/02/28')],
    [Keys.COMPILACION_ELEMENTS_COMPILATOR, new Referencia('https://vicente-aguilera-perez.medium.com/estructura-general-de-un-compilador-df97892f91c3', 'Estructura de un compilador II', COMPILACION_KEY, 'Compilador II', '2024/02/28')],
    [Keys.COMPILACION_DECOMPILE, new Referencia('https://www.techtarget.com/whatis/definition/decompile', 'Descompilar', COMPILACION_KEY, 'Descompilar', '2024/07/21')
        .addRelatedItems(Keys.ANALISIS_DATA_REVERSE_ENGINEERING)
    ]
]);

export const BUILD_KEY = 'Build';
export const BUILD_REF = new Map<string, Referencia>([
    [Keys.BUILD_SINTAXIS_SEMANTICA, new Referencia('https://softwareengineering.stackexchange.com/questions/113800/whats-the-difference-between-syntax-and-semantics', 'Sintaxis & Semantica', BUILD_KEY, 'Sintaxis & Semantica', '2026/09/19')
        .addRelatedItems(Keys.NEURO_MARKETING_SEMANTICA_PRAGMATICA, Keys.BUENAS_PRACTICAS_STATIC_CODE_ANALYSIS, Keys.COMPILACION_STRUCTURE_COMPILATOR, Keys.COMPILACION_ELEMENTS_COMPILATOR)
    ],
    [Keys.BUILD_AZUCAR_SINTACTICO_SAL_SINTACTICA, new Referencia('https://www.genbeta.com/desarrollo/programar-seria-horrible-sin-el-azucar-sintactico-i', 'Azucar & Sal Sintactico', BUILD_KEY, 'Azucar/Sal Sintactico', '2021/11/17', '2026/09/19')
        .addRelatedItems(Keys.META_CARACTERISTICAS_TIPOS)
        .addMoreReferences('https://www.genbeta.com/desarrollo/cometer-errores-seria-mas-facil-sin-la-sal-sintactica-ii')
    ],
    [Keys.BUILD_COERCION, new Referencia('https://developer.mozilla.org/es/docs/Glossary/Type_coercion', 'Coerción', BUILD_KEY, 'Coerción', '2021/11/29')],
    [Keys.BUILD_DUCK_TYPING, new Referencia('https://devopedia.org/duck-typing', 'Duck Typing', BUILD_KEY, 'Duck Typing', '2022/06/14', '2024/11/23')],
    [Keys.BUILD_REPRESENTAR_AUSENCIA, new Referencia('https://www.luisllamas.es/concepto-null-undefined-none/', 'null, undefined y none', BUILD_KEY, 'Ausencia', '2026/07/24')
        .addRelatedItems(Keys.META_CARACTERISTICAS_ARGUMENTS, Keys.EJECUCION_OBJECT_CREATION, Keys.META_CARACTERISTICAS_GENERICS)
    ],
    [Keys.BUILD_CASTING, new Referencia('https://www.w3schools.com/java/java_type_casting.asp', 'Casting', BUILD_KEY, 'Casteo de Datos', '2022/10/28')],
    [Keys.BUILD_VERBOSITY, new Referencia('https://softwareengineering.stackexchange.com/questions/141175/why-is-verbosity-bad-for-a-programming-language', 'Verbosidad', BUILD_KEY, 'Verbosidad', '2023/03/31')],
    [Keys.BUILD_TREE_SHAKING, new Referencia('https://developer.mozilla.org/en-US/docs/Glossary/Tree_shaking', 'TreeShaking', BUILD_KEY, 'Tree Shaking', '2022/03/21')],
    [Keys.BUILD_OFUSCACION, new Referencia('https://www.azulweb.net/ofuscacion-de-codigo-antipatron-o-buena-practica/', 'Ofuscación', BUILD_KEY, 'Ofuscación', '2022/01/10', '2025/08/18')
        .addRelatedItems(Keys.EJECUCION_REFLEXION)
    ],
    [Keys.BUILD_INSTRUMENTS, new Referencia('https://foojay.io/today/who-instruments-the-instrumenters/', 'Instrumentos', BUILD_KEY, 'Instrumentos', '2024/08/18')
        .addRelatedItems(Keys.FRAMEWORKS_FRAMEWORKS, Keys.TESTING_MOCKS)
    ],
    [Keys.BUILD_SDK_VS_API, new Referencia('https://www.g2.com/articles/sdk', 'SDK vs API', BUILD_KEY, 'SDK vs API', '2022/09/29', '2025/01/06')],
    [Keys.BUILD_ERRORS_AND_EXCEPTIONS, new Referencia('https://medium.com/javarevisited/because-i-didnt-know-the-difference-between-exception-and-error-in-java-i-failed-the-interview-b44b07823f72', 'Errors & Exceptions', BUILD_KEY, 'Errors & Exceptions', '2025/01/06')
        .addRelatedItems(Keys.META_CARACTERISTICAS_EXCEPTIONS, Keys.BUENAS_PRACTICAS_EXCEPTIONS)
    ],
    [Keys.BUILD_STREAMS, new Referencia('https://medium.com/javarevisited/best-practices-for-using-java-stream-f0f7585f13ba', 'Streams', BUILD_KEY, 'Streams', '2024/06/29')
        .addRelatedItems(Keys.POO_INMUTABILITY, Keys.PARADIGMAS_FUNCIONAL, Keys.ANALISIS_DATA_BATCH_VS_STREAM)
    ],
    [Keys.BUILD_CALLS_AND_INVOCATION, new Referencia('https://msmk.university/que-es-un-call/', '¿Llamado o invocación de una función?', BUILD_KEY, '¿ Llamado o invocación ?', '2025/12/26')
        .addRelatedItems(Keys.CONOCIMIENTOS_EMPIRICOS_PASTA_THEORY, Keys.POO_POO, Keys.META_CARACTERISTICAS_ARGUMENTS, Keys.EJECUCION_MEMORY_MANAGEMENT, Keys.EJECUCION_RECURSIVIDAD, Keys.META_ESTRUCTURAS_ESTRUCTURAS_DATOS_II, Keys.MALAS_PRACTICAS_CALLBACK_HELL, Keys.META_ESTRUCTURAS_SCOPE)
    ]
]);

export const EJECUCION_KEY = 'Ejecucion';
export const EJECUCION_REF = new Map<string, Referencia>([
    [Keys.EJECUCION_REFLEXION, new Referencia('https://levelup.gitconnected.com/reflecting-on-java-unveiling-the-magic-of-reflection-7140a465ff6b', 'Auto mutabilidad del codigo', EJECUCION_KEY, 'Reflexión', '2021/06/17', '2024/07/12')],
    [Keys.EJECUCION_PROCESS_AND_THREADS, new Referencia('https://www.linkedin.com/posts/bytebytego_systemdesign-coding-interviewtips-activity-7282264394716090368-bJfF/', 'Procesos & Hilos', EJECUCION_KEY, 'Procesos & Hilos', '2021/07/19', '2026/03/28')
        .addRelatedItems(Keys.HARDWARE_OPERATIVE_SYSTEM)
        .addMoreReferences('https://facturapp.weebly.com/hilos.html', 'https://medium.com/@akovtun/concurrency-parallelism-processes-threads-thread-safe-systems-1d4e7d351824')
    ],
    [Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM, new Referencia('https://www.linkedin.com/feed/update/urn:li:activity:7209404927750615040/', 'Concurrencia & Paralelismo', EJECUCION_KEY, 'Concurrencia/Paralelismo', '2021/09/16', '2026/03/28')
        .addRelatedItems(Keys.SYSTEM_DESIGN_FAILS_I, Keys.HARDWARE_IO_BOUND_CPU_BOUND, Keys.HARDWARE_FALSE_SHARING)
        .addMoreReferences('https://www.baeldung.com/cs/concurrency-vs-parallelism', 'https://medium.com/@akovtun/concurrency-parallelism-processes-threads-thread-safe-systems-1d4e7d351824')
    ],
    [Keys.EJECUCION_RECURSIVIDAD, new Referencia('https://codigofacilito.com/articles/articulo_16_10_2019_16_22_35', 'Recursividad', EJECUCION_KEY, 'Recursividad', '2022/02/15', '2026/09/27')
        .addRelatedItems(Keys.BUILD_CALLS_AND_INVOCATION)
    ],
    [Keys.EJECUCION_BACKTRACKING, new Referencia('https://www.ecured.cu/Vuelta_atr%C3%A1s_(backtracking)', 'Back Tracking', EJECUCION_KEY, 'Back tracking', '2022/02/21')],
    [Keys.EJECUCION_OBJECT_CREATION, new Referencia('https://medium.com/technology-hits/minimizing-object-creation-for-high-performance-java-applications-553f9c9278c1', 'Creacion de Objetos', EJECUCION_KEY, 'Objetos', '2024/11/23')
        .addRelatedItems(Keys.PATRONES_DESGLOSE_GOF, Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION)
    ],
    [Keys.EJECUCION_MEMORY_MANAGEMENT, new Referencia('https://prepare.sh/articles/memory-management-fundamentals', 'Manejo de la memoria', EJECUCION_KEY, 'Manejo de la memoria', '2025/04/28', '2026/09/27')
        .addRelatedItems(Keys.COMPILACION_INTERPRETADOS, Keys.COMPILACION_COMPILACION, Keys.PARADIGMAS_IMPERATIVO, Keys.POO_INMUTABILITY)
        .addMoreReferences("https://medium.com/@alexander.paul.gilbert/oop-vs-functional-is-dead-ff51a70c83ce")
    ],
    [Keys.EJECUCION_MEMORY_AND_GARBAGE, new Referencia('https://www.computerworld.com/article/2596992/memory-leaks-and-garbage-collection.html', 'Fugas de memoria y recoleccion de basura', EJECUCION_KEY, 'Fugas de memoria', '2022/08/08')],
    [Keys.EJECUCION_FOOTPRINT, new Referencia('https://www.pcmag.com/encyclopedia/term/memory-footprint', 'Huella en memoria', EJECUCION_KEY, 'Huellas de memoria', '2023/11/03')],
    [Keys.EJECUCION_MEMORY_SAFETY, new Referencia('https://stackoverflow.blog/2024/03/04/in-rust-we-trust-white-house-office-urges-memory-safety', 'Seguridad en la memoria', EJECUCION_KEY, 'Seguridad en la memoria', '2024/03/26')],
    [Keys.EJECUCION_MEMORY_PROFILING, new Referencia('https://grafana.com/docs/pyroscope/latest/introduction/what-is-profiling/', 'Profiling', EJECUCION_KEY, 'Profiling', '2024/05/05', '2026/09/27')
        .addRelatedItems(Keys.TESTING_ADVANCED_PERFORMANCE)
    ],
    [Keys.EJECUCION_BLOCKING_AND_NO_BLOCKING, new Referencia('https://www.geeksforgeeks.org/blocking-and-nonblocking-io-in-operating-system/', 'Operaciones Bloqueantes & No Bloqueantes', EJECUCION_KEY, 'Bloqueos/Sin Bloqueos', '2024/05/12')],
    [Keys.EJECUCION_FEATURE_FLAGS, new Referencia('https://www.optimizely.com/optimization-glossary/feature-flags/', 'Feature Flags', EJECUCION_KEY, 'Feature Flags', '2023/11/30', '2025/05/12')
        .addRelatedItems(Keys.CD_CI_DEPLOYMENT_PATTERNS)
    ],
    [Keys.EJECUCION_CACHE_AND_TYPES, new Referencia('https://medium.com/@junfeng0828/d884ccac7c87', 'Estrategias del Cache', EJECUCION_KEY, 'Estrategias del Cache', '2024/10/19')],
    [Keys.EJECUCION_CACHE_EVICTION, new Referencia('https://bytebytego.com/guides/most-popular-cache-eviction/', 'Invalidación del Cache', EJECUCION_KEY, 'Cache Eviction', '2026/09/26')
        .addRelatedItems(Keys.SYSTEM_DESIGN_CONCEPTS_I, Keys.OBSERVABILIDAD_COMMON_METRICS_I, Keys.META_ESTRUCTURAS_ESTRUCTURAS_DATOS_II)
        .addMoreReferences('https://medium.com/@premchandu.in/7-cache-eviction-strategies-you-should-know-0bc4f08fd414')
    ],
    [Keys.EJECUCION_DEAD_LOCKS, new Referencia('https://www.linkedin.com/posts/bytebytego_systemdesign-coding-interviewtips-activity-7288797053613166592-CNce/', 'DeadLocks - Bloqueos', EJECUCION_KEY, 'DeadLocks - Bloqueos', '2025/01/26')
        .addRelatedItems(Keys.PERSISTENCY_ADVANCED_LOCKING, Keys.PERSISTENCY_DBMS, Keys.PERSISTENCY_DQL_DDL_DML_DCL_TCL)
    ],
    [Keys.EJECUCION_ASINCRONISMO, new Referencia('https://code.likeagirl.io/concurrency-parallelism-async-47312e0be553', 'Asincronismo', EJECUCION_KEY, 'Asincronismo', '2026/03/30')
        .addRelatedItems(Keys.HARDWARE_LAWS_SCALABILITY, Keys.MALAS_PRACTICAS_CALLBACK_HELL, Keys.HARDWARE_IO_BOUND_CPU_BOUND, Keys.POO_INMUTABILITY, Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS)
    ],
    [Keys.EJECUCION_PREMATURE_OPTIMIZATION, new Referencia('https://java-design-patterns.com/es/principles/#avoid-premature-optimization', 'Optimización prematura', EJECUCION_KEY, 'Optimización prematura', '2026/04/10')
        .addRelatedItems(Keys.HARDWARE_LAWS_SCALABILITY, Keys.REQUISITOS_PRAGMATIC_ENGINEER, Keys.PRINCIPIOS_STUPID)
        .addMoreReferences('https://softwareengineering.stackexchange.com/questions/99445/is-micro-optimisation-important-when-coding', 'https://softwareengineering.stackexchange.com/questions/80084/is-premature-optimization-really-the-root-of-all-evil')
    ],
    [Keys.EJECUCION_EXPRESIONES_CRON, new Referencia('https://adictosaltrabajo.com/2010/02/22/expresiones-cron/', 'Expresiones CRON', EJECUCION_KEY, 'Expresiones CRON', '2026/06/18')
        .addRelatedItems(Keys.META_ESTRUCTURAS_REGEX, Keys.SYSTEM_DESIGN_SYSTEM_TYPES_I)
    ]
]);

export const CONOCIMIENTO_EMPIRICO_KEY = 'Empirico';
export const CONOCIMIENTO_EMPIRICO_REF = new Map<string, Referencia>([
    [Keys.CONOCIMIENTOS_EMPIRICOS_CRISTALES_ROTOS, new Referencia('https://lamenteesmaravillosa.com/la-teoria-las-ventanas-rotas/', 'Cristales rotos ó Ventanas rotas', CONOCIMIENTO_EMPIRICO_KEY, 'Cristales rotos', '2021/04/17', '2026/04/18')
        .addRelatedItems(Keys.CALIDAD_CLEAN_CODE)
    ],
    [Keys.CONOCIMIENTOS_EMPIRICOS_TIPOS_PROGRAMADORES, new Referencia('https://stevenbenner.com/2010/07/the-5-types-of-programmers/', 'Tipos de programadores', CONOCIMIENTO_EMPIRICO_KEY, 'Programadores', '2021/04/18')],
    [Keys.CONOCIMIENTOS_EMPIRICOS_MULTI_TASKING, new Referencia('https://www.nationalgeographicla.com/ciencia/2022/11/como-nos-afecta-el-multitasking-3-efectos-de-la-multitarea', 'Pros y Contras del Multitasking', CONOCIMIENTO_EMPIRICO_KEY, 'Multitarea', '2021/05/24', '2025/07/08')],
    [Keys.CONOCIMIENTOS_EMPIRICOS_PASTA_THEORY, new Referencia('https://www.techtarget.com/it-infrastructure/tip/Fix-spaghetti-code-and-other-pasta-theory-antipatterns', 'Teoria de la pasta', CONOCIMIENTO_EMPIRICO_KEY, 'Código como pasta', '2022/07/17')
        .addRelatedItems(Keys.ANALISIS_COHESERS_DECOUPLERS)
        .addMoreReferences('https://www.evozon.com/where-pasta-and-programming-meet/')
    ],
    [Keys.CONOCIMIENTOS_EMPIRICOS_THINGS_THAT_ARE_NOT_TAUGHT, new Referencia('https://vadimkravcenko.com/shorts/things-they-didnt-teach-you/', 'Cosas que no se enseñan', CONOCIMIENTO_EMPIRICO_KEY, 'Cosas que no se enseñan', '2023/02/09')],
    [Keys.CONOCIMIENTOS_EMPIRICOS_CODING_EASY_PART, new Referencia('https://swizec.com/blog/coding-is-the-easy-part/', 'Codificar es la parte facil', CONOCIMIENTO_EMPIRICO_KEY, 'Codificar es facil', '2023/12/11', '2025/07/13')
        .addRelatedItems(Keys.LEYES_HYRUM)
    ],
    [Keys.CONOCIMIENTOS_EMPIRICOS_BOYS_SCOUTS, new Referencia('https://www.linkedin.com/pulse/la-regla-de-los-boys-scouts-hugo-raher/', 'Regla de los Boys Scouts', CONOCIMIENTO_EMPIRICO_KEY, 'Boys Scouts', '2024/04/16')],
    [Keys.CONOCIMIENTOS_EMPIRICOS_PAIR_PROGRAMMING, new Referencia('https://stackoverflow.blog/2024/04/03/developers-with-ai-assistants-need-to-follow-the-pair-programming-model', 'Pair Programing con IA', CONOCIMIENTO_EMPIRICO_KEY, 'Pair Programing', '2024/05/26')],
    [Keys.CONOCIMIENTOS_EMPIRICOS_STAGES_COMPETENCE_MODEL, new Referencia('https://www.innovationtraining.org/the-four-stages-of-competence-model/', 'Etapas del modelo de competencia', CONOCIMIENTO_EMPIRICO_KEY, 'Modelo de competencia', '2024/09/09')],
    [Keys.CONOCIMIENTOS_EMPIRICOS_EXPIERENCE_LESSONS, new Referencia('https://dev.jimgrey.net/2024/07/03/lessons-learned-in-35-years-of-making-software/', 'Experiencia', CONOCIMIENTO_EMPIRICO_KEY, 'Experiencia', '2024/10/31')],
    [Keys.CONOCIMIENTOS_EMPIRICOS_CODE_MAINTAINER, new Referencia('https://www.danieleteti.it/post/the-art-of-invisible-code-es/', 'Mantenimiento de codigo', CONOCIMIENTO_EMPIRICO_KEY, 'Mantenimiento', '2025/07/08', '2026/04/10')
        .addRelatedItems(Keys.WEB_MENOR_SORPRESA, Keys.REFACTORING_CLEAN_CODE, Keys.BUILD_OFUSCACION, Keys.LEYES_HYRUM)
    ],
    [Keys.CONOCIMIENTOS_EMPIRICOS_LESSONS_AND_LEADER_TECHNICAL, new Referencia('https://medium.com/javarevisited/5-programming-lessons-i-wish-someone-had-beaten-into-my-head-early-on-af88960ac480', 'Lecciones técnicas y de liderazgo', CONOCIMIENTO_EMPIRICO_KEY, 'Lecciones & Liderazgo', '2025/10/04')
        .addRelatedItems(Keys.REFACTORING_CLEAN_CODE, Keys.POO_ABSTRACTIONS, Keys.PRINCIPIOS_YAGNI, Keys.POO_HERENCIA_COMPOSICION, Keys.REFACTORING_GOOD_AND_BAD_PRACTICES, Keys.PRINCIPIOS_KISS, Keys.MALAS_PRACTICAS_CONTRA_CALIDAD, Keys.PEOPLE_LANGUAGE_UBICUOS, Keys.PEOPLE_SINDROMES_LABORALES, Keys.CALIDAD_CODE_REVIEWS, Keys.PERSISTENCY_INTERMEDIATE_ORM, Keys.PERSISTENCY_INTERMEDIATE_N_1_SELECTS)
        .addMoreReferences('https://medium.com/javarevisited/what-no-one-told-me-about-becoming-a-tech-lead-0d16f689aa6a')
    ],
    [Keys.CONOCIMIENTOS_EMPIRICOS_MODEL_T, new Referencia('https://ingenieriadesoftware.es/que-es-t-shaped-developer-y-como-serlo/', 'T-shaped, Modelo T', CONOCIMIENTO_EMPIRICO_KEY, 'Modelo T', '2026/02/07')],
    [Keys.CONOCIMIENTOS_EMPIRICOS_JEVONS, new Referencia('https://www.linkedin.com/posts/gustavo-ghioldi-a5722946_softwareengineering-jevonsparadox-wirthslaw-share-7438903908975947776-26fm/', 'Paradoja de Jevons', CONOCIMIENTO_EMPIRICO_KEY, 'Paradoja de Jevons', '2026/04/18')
        .addRelatedItems(Keys.LEYES_MOORE_AND_WIRTH)
        .addMoreReferences('https://psicologiaymente.com/cultura/paradoja-jevons')
    ],
    [Keys.CONOCIMIENTOS_EMPIRICOS_BREAKING_PRODUCTION_LESSONS, new Referencia('https://www.linkedin.com/posts/anton-zaides_7-software-engineering-lessons-you-learn-share-7450966788504231936-tQ0_/', 'Lecciones despues de romper produccion', CONOCIMIENTO_EMPIRICO_KEY, 'Breaking Production', '2026/06/04')
        .addRelatedItems(Keys.CD_CI_ROLLING_DEPLOYMENT, Keys.CD_CI_FAILOVER, Keys.SYSTEM_DESIGN_RESILIENCE, Keys.BUENAS_PRACTICAS_DEBUGGING, Keys.PEOPLE_POST_MORTEM, Keys.OBSERVABILIDAD_MONITORING_AND_ALERTS)
        .addMoreReferences('https://psicologiaymente.com/reflexiones/frases-oscar-wilde')
    ],
    [Keys.CONOCIMIENTOS_EMPIRICOS_DEUDA_COGNITIVA, new Referencia('https://newsletter.getdx.com/p/cognitive-debt-the-hidden-risk-in', 'Deuda cognitiva', CONOCIMIENTO_EMPIRICO_KEY, 'Deuda cognitiva', '2026/08/02')
        .addRelatedItems(Keys.AGILES_DEUDA_TECNICA, Keys.REFACTORING_DEUDA_TECNICA, Keys.PEOPLE_PEOPLE_PROCESS_TECNOLOGY, Keys.PEOPLE_ONA, Keys.CALIDAD_CLEAN_CODE, Keys.CALIDAD_CODE_REVIEWS, Keys.PEOPLE_BURNOUT, Keys.PEOPLE_DIKW, Keys.CALIDAD_CODE_REVIEWS_IA)
        .addMoreReferences('https://www.udesa.edu.ar/noticias/deuda-cognitiva-el-reto-de-aprovechar-la-ia-sin-perder-el-pensamiento-critico')
    ],
    [Keys.CONOCIMIENTOS_EMPIRICOS_PROGRAMING_TACTIC_VS_STRATEGIC, new Referencia('https://newsletter.pragmaticengineer.com/p/the-philosophy-of-software-design', 'Programación Tactica vs Estrategica', CONOCIMIENTO_EMPIRICO_KEY, 'Tactica vs Estrategia', '2026/08/23')
        .addRelatedItems(Keys.REFACTORING_DEUDA_TECNICA, Keys.ESTRATEGIAS_DESARROLLO_BOTTOM_UP_AND_TOP_DOWN, Keys.ARQUITECTURAS_IMPL_DESCOMPOSICION_MODULAR, Keys.ESTRATEGIAS_DESARROLLO_TDD, Keys.METODOLOGIAS_AGILES, Keys.META_ESTRUCTURAS_SISTEMAS_COMPLEJOS, Keys.CALIDAD_CODE_ROT, Keys.REFACTORING_DEUDA_TECNICA_TYPES)
        .addMoreReferences('https://dev.to/menilek/til-today-i-learned-tactical-vs-strategic-programming-14ae')
    ],
    [Keys.CONOCIMIENTOS_EMPIRICOS_PUTT_PETER, new Referencia('https://hacker-laws.com/#putts-law', 'Ley de Putt & Principio de Peter', CONOCIMIENTO_EMPIRICO_KEY, 'Peter & Putt', '2026/10/01')
        .addMoreReferences('https://hacker-laws.com/#the-peter-principle', 'https://hacker-laws.com/#the-dilbert-principle')
    ]
]);

export const CONOCIMIENTO_PSICOLOGICO_KEY = 'Psicologico';
export const CONOCIMIENTO_PSICOLOGICO_REF = new Map<string, Referencia>([
    [Keys.CONOCIMIENTOS_PSICOLOGICOS_STATUS_QUO, new Referencia('https://psicologiaymente.com/social/sesgo-statu-quo/', 'Status Quo', CONOCIMIENTO_PSICOLOGICO_KEY, 'Status Quo', '2021/04/24', '2025/07/08')],
    [Keys.CONOCIMIENTOS_PSICOLOGICOS_COSTO_HUNDIDO, new Referencia('https://psicologiaymente.com/psicologia/falacia-costo-hundido/', 'Falacia del costo hundido', CONOCIMIENTO_PSICOLOGICO_KEY, 'Costo Hundido', '2021/04/24', '2026/04/18')
        .addRelatedItems(Keys.REFACTORING_REWRITE_TRAP)
    ],
    [Keys.CONOCIMIENTOS_PSICOLOGICOS_SESGOS_COGNITIVOS, new Referencia('https://www.brainvestigations.com/neurociencia/sesgo-cognitivo-negocios/', 'Algunos Sesgos cognitivos', CONOCIMIENTO_PSICOLOGICO_KEY, 'Sesgos Cognitivos', '2021/05/01', '2026/11/01')
        .addRelatedItems(Keys.TESTING_GRAFOS_CAUSA_EFECTO, Keys.OBSERVABILIDAD_CORRELATION_CAUSATION, Keys.REQUISITOS_REQUIREMENTS_ENGINEERING)
        .addMoreReferences('https://jcduran.es/que-es-la-falacia-causa-falsa/', 'https://psicologiaymente.com/inteligencia/sesgos-cognitivos-efecto-psicologico')
    ],
    [Keys.CONOCIMIENTOS_PSICOLOGICOS_PREJUICIOS, new Referencia('https://www.boream.com/insights/sesgos-cognitivos-y-prejuicios-en-los-procesos-de-diseno-de-interfaz-como-combatirlos', 'Prejuicios', CONOCIMIENTO_PSICOLOGICO_KEY, 'Prejuicios', '2021/12/17')],
    [Keys.CONOCIMIENTOS_PSICOLOGICOS_MAXWELL_CURVE, new Referencia('https://www.scrumnetwork.com/blog/scrum-no-te-apresures-no-te-detengas', 'La curva de Maxwell', CONOCIMIENTO_PSICOLOGICO_KEY, 'Curva de Maxwell', '2021/06/14', '2024/04/16')],
    [Keys.CONOCIMIENTOS_PSICOLOGICOS_DUNNIN_KRUGGER, new Referencia('https://www.awenpsicologia.com/efecto-dunning-kruger/', 'Efecto Dunning-Kruger', CONOCIMIENTO_PSICOLOGICO_KEY, 'Dunning-Kruger', '2022/02/09')],
    [Keys.CONOCIMIENTOS_PSICOLOGICOS_REFORZAMIENTO_SKINNER, new Referencia('https://psicologiaymente.com/psicologia/teoria-reforzamiento-skinner', 'Reforzamiento de conductas', CONOCIMIENTO_PSICOLOGICO_KEY, 'Reforzamiento', '2022/05/03')],
    [Keys.CONOCIMIENTOS_PSICOLOGICOS_AVESTRUZ, new Referencia('https://www.baeldung.com/cs/ostrich-algorithm', 'Algoritmo del Avestruz', CONOCIMIENTO_PSICOLOGICO_KEY, 'Avestruz', '2021/12/17', '2025/01/18')
        .addRelatedItems(Keys.EJECUCION_DEAD_LOCKS, Keys.HARDWARE_OPERATIVE_SYSTEM)
    ],
    [Keys.CONOCIMIENTOS_PSICOLOGICOS_BOILING_FROG, new Referencia('https://www.linkedin.com/pulse/boiling-frog-syndrome-suyash-jaju/', 'Sindrome de la Rana Hervida', CONOCIMIENTO_PSICOLOGICO_KEY, 'Rana Hervida', '2024/04/16')],
    [Keys.CONOCIMIENTOS_PSICOLOGICOS_ZEIGARNIK, new Referencia('https://psicologiaymente.com/psicologia/efecto-zeigarnik', 'Efecto Zeigarnik', CONOCIMIENTO_PSICOLOGICO_KEY, 'Efecto Zeigarnik', '2024/05/13')
        .addRelatedItems(Keys.WEB_GESTALT)
    ]
]);

export const LEYES_KEY = 'Leyes';
export const LEYES_REF = new Map<string, Referencia>([
    [Keys.LEYES_SILVER_BULLETS, new Referencia('https://gist.github.com/esparta/582e43af7b803e0aaf69', 'Balas de Plata', LEYES_KEY, 'Balas de Plata', '2021/03/29', '2024/07/14')],
    [Keys.LEYES_LEHMAN, new Referencia('https://medium.com/@cartontabla/las-leyes-de-lehman-b57c623c3404', 'Leyes de Lehman - Evolución del software', LEYES_KEY, 'Leyes de Lehman', '2021/03/29', '2024/09/22')],
    [Keys.LEYES_CONWAY, new Referencia('https://www.javiergarzas.com/2015/06/conway.html', 'Ley de Conway', LEYES_KEY, 'Ley de Conway', '2021/04/04')
        .addRelatedItems(Keys.PEOPLE_LANGUAGE_UBICUOS)
    ],
    [Keys.LEYES_MURPHY, new Referencia('https://www.caracteristicas.co/ley-de-murphy/', 'Ley de Murphy', LEYES_KEY, 'Ley de Murphy', '2021/04/04')],
    [Keys.LEYES_PENDULO, new Referencia('http://www.grupocrece.es/blog/Psicolog%C3%ADala-ley-del-pndulo-en-psicologa', 'Ley del pendulo', LEYES_KEY, 'Ley del pendulo', '2021/07/14')],
    [Keys.LEYES_HYRUM, new Referencia('https://thebootstrappedfounder.com/hyrums-law/', 'Ley de Hyrum', LEYES_KEY, 'Ley de Hyrum', '2022/05/27')],
    [Keys.LEYES_LEBLANC, new Referencia('https://www.quora.com/What-resources-could-I-read-about-Leblancs-law', 'Ley de Leblanc', LEYES_KEY, 'Ley de Leblanc´s', '2022/06/04', '2026/07/25')
        .addRelatedItems(Keys.CONOCIMIENTOS_EMPIRICOS_BOYS_SCOUTS, Keys.REFACTORING_REWRITE_TRAP)
        .addMoreReferences('https://www.karllhughes.com/posts/five-takeaways-from-clean-code-a-handbook-of-agile-software-craftsmanship')
    ],
    [Keys.LEYES_INTERNET, new Referencia('https://www.bbc.com/mundo/noticias-46102313.amp', 'Conductas en internet', LEYES_KEY, 'Leyes En Internet', '2022/06/16')],
    [Keys.LEYES_PARETO, new Referencia('https://www.becas-santander.com/es/blog/ley-de-pareto.html', 'Ley de Pareto', LEYES_KEY, 'Ley de Pareto', '2023/02/04')],
    [Keys.LEYES_BROOKS, new Referencia('https://www.genbeta.com/desarrollo/ley-brooks-desarrollo-software-clasico-profesion-que-habria-hecho-imposible-linux/amp', 'Ley de Brooks', LEYES_KEY, 'Ley de Brooks', '2023/03/24')],
    [Keys.LEYES_MOORE_AND_WIRTH, new Referencia('https://blogs.uoc.edu/informatica/la-ley-de-wirth-la-ley-de-moore-inversa-del-software/', 'Ley de Moore & Ley de Wirth', LEYES_KEY, 'Moore & Wirth', '2023/07/04')],
    [Keys.LEYES_AMDAHL, new Referencia('https://www.techtarget.com/whatis/definition/Amdahls-law', 'Ley de Amdahls', LEYES_KEY, 'Ley de Amdahls', '2023/08/25')],
    [Keys.LEYES_GALL, new Referencia('https://deviq.com/laws/galls-law', 'Ley de Gall', LEYES_KEY, 'Ley de Gall', '2024/05/13')],
    [Keys.LEYES_KIDLIN, new Referencia('https://www.linkedin.com/pulse/5-leyes-famosas-aplicadas-en-la-pmo-lourdes-medina-pfmp-pmp-pmo-cp-zv4ke/', 'Ley de Kidlin', LEYES_KEY, 'Ley de Kidlin', '2024/07/14')
        .addRelatedItems(Keys.AGILES_DEMING)
    ],
    [Keys.LEYES_GOODHARTS, new Referencia('https://levelup.gitconnected.com/9-laws-that-every-software-developer-should-know-a5518bfef022', 'Ley de Goodhart’s', LEYES_KEY, 'Ley de Goodhart’s', '2024/11/08')],
    [Keys.LEYES_LINUS, new Referencia('https://levelup.gitconnected.com/9-laws-that-every-software-developer-should-know-a5518bfef022', 'Ley de Linus', LEYES_KEY, 'Ley de Linus', '2024/11/09')],
    [Keys.LEYES_HOFSTADTER, new Referencia('https://levelup.gitconnected.com/9-laws-that-every-software-developer-should-know-a5518bfef022', 'Ley de Hofstadter', LEYES_KEY, 'Ley de Hofstadter', '2024/11/10')
        .addRelatedItems(Keys.PEOPLE_GESTION_EXPECTATIVAS)
    ],
    [Keys.LEYES_LITTLE, new Referencia('https://safetyculture.com/es/temas/ley-de-little/', 'Ley de Little', LEYES_KEY, 'Ley de Little', '2025/08/04')
        .addRelatedItems(Keys.SYSTEM_DESIGN_QUEUES, Keys.METODOLOGIAS_KANBAN, Keys.AGILES_ESTIMATION_LAWS)
    ],
    [Keys.LEYES_ARQUITECTURE, new Referencia('https://lawsofsoftwareengineering.com/laws/law-of-leaky-abstractions/', 'Leyes sobre Arquitectura', LEYES_KEY, 'Leyes & Arquitectura', '2026/05/18')
        .addRelatedItems(Keys.POO_ABSTRACTIONS, Keys.PATRONES_ADVANCED_STRANGLER_FIG, Keys.WEB_SIMPLIFY_DESIGN, Keys.SYSTEM_DESIGN_FAILS_I, Keys.PERSISTENCY_INTERMEDIATE_ORM)
        .addMoreReferences('https://lawsofsoftwareengineering.com/laws/law-of-unintended-consequences/', 'https://lawsofsoftwareengineering.com/laws/second-system-effect/', 'https://lawsofsoftwareengineering.com/laws/zawinskis-law/')
    ],
    [Keys.LEYES_BRANDOLINI, new Referencia('https://psicologiaymente.com/social/ley-de-brandolini', 'Ley de Brandolini', LEYES_KEY, 'Ley de Brandolini', '2026/05/28')
        .addRelatedItems(Keys.PEOPLE_SINDROMES_LABORALES, Keys.CONOCIMIENTOS_PSICOLOGICOS_SESGOS_COGNITIVOS)
    ],
    [Keys.LEYES_HICK_HYMAN, new Referencia('https://hacker-laws.com/#hicks-law-hick-hyman-law', 'Hick Hyman', LEYES_KEY, 'Ley de Hick-Hyman', '2026/10/01')
        .addRelatedItems(Keys.WEB_USER_INTERFACE, Keys.WEB_USER_XPERIENCE)
    ],
    [Keys.LEYES_BUS_FACTOR, new Referencia('https://lawsofsoftwareengineering.com/laws/bus-factor/', 'Bus Factor', LEYES_KEY, 'Bus Factor', '2026/11/23')
        .addRelatedItems(Keys.VERSIONAMIENTO_DOCUMENTATION, Keys.CALIDAD_CODE_REVIEWS)
    ]
]);

export const CONTENEDORES_KEY = 'Contenedores';
export const CONTAINERS_REF = new Map<string, Referencia>([
    [Keys.CONTENEDORES_LXC, new Referencia('https://earthly.dev/blog/lxc-vs-docker/', 'Linux Containers', CONTENEDORES_KEY, 'Linux Containers', '2022/05/13', '2024/04/06')],
    [Keys.CONTENEDORES_DOCKER, new Referencia('https://www.xataka.com/otros/docker-a-kubernetes-entendiendo-que-contenedores-que-mayores-revoluciones-industria-desarrollo', '¿ Que es Docker ?', CONTENEDORES_KEY, 'Docker', '2021/01/28')],
    [Keys.CONTENEDORES_IMAGES, new Referencia('https://clouding.io/hc/es/articles/360010283060-Trabajando-con-im%C3%A1genes-en-Docker', '¿ Que es una imagen ?', CONTENEDORES_KEY, 'Imagenes', '2021/05/01', '2026/03/18')],
    [Keys.CONTENEDORES_CONTAINERS, new Referencia('https://aws.amazon.com/es/what-is/containerization/', '¿ Que es un contenedor ?', CONTENEDORES_KEY, 'Contenedores', '2021/05/01', '2026/03/24')
        .addRelatedItems(Keys.REFACTORING_MODERNIZATION_LEGACY)
        .addMoreReferences('Keys.https://aulasoftwarelibre.github.io/taller-de-docker/containers/')
    ],
    [Keys.CONTENEDORES_VOLUMES, new Referencia('https://www.josedomingo.org/pledin/2016/05/gestion-del-almacenamiento-en-docker', '¿ Que es un volumen ?', CONTENEDORES_KEY, 'Volumenes', '2021/05/01')],
    [Keys.CONTENEDORES_REDES, new Referencia('https://docs.docker.com/network/', 'Redes en Docker', CONTENEDORES_KEY, 'Redes', '2024/04/06', '2025/03/09')],
    [Keys.CONTENEDORES_FILE, new Referencia('https://docs.docker.com/develop/develop-images/dockerfile_best-practices/', 'Construcción de imagenes', CONTENEDORES_KEY, 'Docker File', '2021/05/01')],
    [Keys.CONTENEDORES_DOCKER_COMPOSE, new Referencia('https://docs.docker.com/compose/intro/features-uses/', 'Orquestación con Docker Compose', CONTENEDORES_KEY, 'Docker Compose', '2024/04/06', '2025/03/10')],
    [Keys.CONTENEDORES_KUBERNETES, new Referencia('https://kubernetes.io/es/docs/concepts/overview/what-is-kubernetes/', 'Kubernetes', CONTENEDORES_KEY, 'Kubernetes', '2022/05/13', '2025/04/02')
        .addRelatedItems(Keys.NUBE_IAAS_PAAS_SAAS)
    ],
    [Keys.CONTENEDORES_ORCHESTRATION, new Referencia('https://geekflare.com/container-orchestration-software/', 'Orquestación', CONTENEDORES_KEY, 'Orquestación', '2023/07/07')],
    [Keys.CONTENEDORES_OPEN_CONTAINER, new Referencia('https://opencontainers.org/about/overview/', 'Open Container Initiative', CONTENEDORES_KEY, 'Open Container Initiative', '2023/07/16')],
    [Keys.CONTENEDORES_SECURE_ORCHESTRATION, new Referencia('https://levelup.gitconnected.com/docker-vs-podman-a-new-era-in-secure-orchestration-957ea2123098', 'Seguridad en Orquestación', CONTENEDORES_KEY, 'Seguridad', '2024/05/25')],
    [Keys.CONTENEDORES_ARQUITECTURE, new Referencia('https://medium.com/@dmosyan/deep-dive-into-docker-containers-architecture-and-features-530a937f4c87', 'Arquitectura en Docker', CONTENEDORES_KEY, 'Arquitectura', '2024/08/04')],
    [Keys.CONTENEDORES_IMAGES_DISTROLESS_HARDENED, new Referencia('https://bell-sw.com/blog/distroless-containers-for-security-and-size/', 'Imagenes Distroless & Hardened', CONTENEDORES_KEY, 'Distroless & Hardened', '2025/05/15', '2026/03/18')
        .addRelatedItems(Keys.EJECUCION_MEMORY_MANAGEMENT, Keys.HARDWARE_VIRTUAL_MACHINES_VS_CONTAINERS, Keys.SECURITY_CVE, Keys.VERSIONAMIENTO_BOM, Keys.CD_CI_DEPLOYMENT_PIPELINES)
        .addMoreReferences('https://hopla.tech/docker-hardened-images-dhi/')
    ],
    [Keys.CONTENEDORES_RUNTIME, new Referencia('https://www.docker.com/blog/containerd-vs-docker/', 'Ejecución de contenedores', CONTENEDORES_KEY, 'Runtime', '2026/02/01')
        .addRelatedItems(Keys.HARDWARE_OPERATIVE_SYSTEM, Keys.HARDWARE_CLI, Keys.VERSIONAMIENTO_LICENSES)
        .addMoreReferences('https://galvarado.com.mx/post/container-runtimes/', 'https://kubernetes.io/blog/2018/05/24/kubernetes-containerd-integration-goes-ga/')
    ],
    [Keys.CONTENEDORES_TESTCONTAINERS, new Referencia('https://testcontainers.com/getting-started/', 'Testcontainers', CONTENEDORES_KEY, 'Testcontainers', '2026/02/08')
        .addRelatedItems(Keys.TESTING_ADVANCED_ENVIRONMENT, Keys.TESTING_INTEGRATION, Keys.CD_CI_DEPLOYMENT_PIPELINES)
        .addMoreReferences('https://www.docker.com/blog/testcontainers-testing-with-real-dependencies/')
    ]
]);

export const ESTRATEGIAS_DESARROLLO_KEY = 'Estrategias-Desarrollo';
export const ESTRATEGIAS_DESARROLLO_REF = new Map<string, Referencia>([
    [Keys.ESTRATEGIAS_DESARROLLO_DDD, new Referencia('https://github.com/jatubio/5minutos_laravel/wiki/Resumen-sobre-DDD.-Domain-Driven-Design', 'Diseño Orientado a Dominios', ESTRATEGIAS_DESARROLLO_KEY, 'DDD', '2021/01/10', '2025/02/28')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_HEXAGONAL)
    ],
    [Keys.ESTRATEGIAS_DESARROLLO_BDD, new Referencia('https://www.itdo.com/blog/que-es-bdd-behavior-driven-development/', 'Desarrollo Dirigido por Comportamiento', ESTRATEGIAS_DESARROLLO_KEY, 'BDD', '2021/02/11', '2025/02/02')
        .addRelatedItems(Keys.USER_HISTORIES_FORMATS)
    ],
    [Keys.ESTRATEGIAS_DESARROLLO_TDD, new Referencia('https://www.paradigmadigital.com/dev/tdd-como-metodologia-de-diseno-de-software/', 'Desarrollo Dirigido por Tests', ESTRATEGIAS_DESARROLLO_KEY, 'TDD', '2021/02/11', '2026/08/23')
        .addRelatedItems(Keys.REFACTORING_HOW, Keys.TESTING_COBERTURA)
        .addMoreReferences('https://softwarecrafters.io/javascript/tdd-test-driven-development')
    ],
    [Keys.ESTRATEGIAS_DESARROLLO_ATDD, new Referencia('https://www.javiergarzas.com/2015/07/que-es-eso-de-atdd.html', 'Desarrollo por pruebas de aceptación', ESTRATEGIAS_DESARROLLO_KEY, 'ATDD', '2021/02/11', '2026/03/18')],
    [Keys.ESTRATEGIAS_DESARROLLO_BOTTOM_UP_AND_TOP_DOWN, new Referencia('https://asana.com/es/resources/top-down-approach', 'Bottom Up & Top Down', ESTRATEGIAS_DESARROLLO_KEY, 'Enfoques Up & Down', '2021/04/04', '2025/02/02')],
    [Keys.ESTRATEGIAS_DESARROLLO_TLD_TDD, new Referencia('https://medium.com/swlh/tdd-vs-tld-and-what-is-the-minimum-code-coverage-needed-f380181d3400', 'Tests al final del desarrollo', ESTRATEGIAS_DESARROLLO_KEY, 'TLD vs TDD', '2021/07/03', '2025/02/02')],
    [Keys.ESTRATEGIAS_DESARROLLO_BDUF, new Referencia('https://www.freecodecamp.org/news/the-pros-and-cons-of-big-design-up-front-and-what-i-do-instead-375f00542dec/', 'Big Design Up Front', ESTRATEGIAS_DESARROLLO_KEY, 'BDUF', '2022/07/20', '2025/06/30')
        .addRelatedItems(Keys.METODOLOGIAS_CASCADA)
    ],
    [Keys.ESTRATEGIAS_DESARROLLO_SCREAMING_DESIGN, new Referencia('https://medium.com/@mubashirhussain29/the-screaming-architecture-story-08750691291f', 'Diseño a gritos', ESTRATEGIAS_DESARROLLO_KEY, 'Gritos', '2024/05/25')
        .addRelatedItems(Keys.META_ESTRUCTURAS_VERTICAL_AND_HORIZONTAL)
    ],
    [Keys.ESTRATEGIAS_DESARROLLO_SDLC, new Referencia('https://www.netguru.com/blog/stages-of-software-development', 'Ciclo de Vida del Desarrollo de Software', ESTRATEGIAS_DESARROLLO_KEY, 'SDLC', '2024/06/29')],
    [Keys.ESTRATEGIAS_DESARROLLO_SDLC_IA, new Referencia('https://www.linkedin.com/posts/soymanuelzapata_langchain-google-y-anthropic-publicaron-share-7499566549909835776-bboE/', 'SDLC asistido por IA', ESTRATEGIAS_DESARROLLO_KEY, 'SDLC con IA', '2026/09/03')
        .addRelatedItems(Keys.CONOCIMIENTOS_EMPIRICOS_JEVONS)
        .addMoreReferences('https://www.langchain.com/blog/the-agent-development-lifecycle', 'https://claude.com/blog/the-ai-native-sdlc-playbook', 'https://www.kaggle.com/whitepaper-the-new-SDLC-with-vibe-coding', 'https://resources.rework.com/es/libraries/ai-terms/human-in-the-loop')
    ],
    [Keys.ESTRATEGIAS_DESARROLLO_BFF, new Referencia('https://levelup.gitconnected.com/backend-for-frontend-bff-architecture-64fa9f316a5a', 'Backend For Frontened', ESTRATEGIAS_DESARROLLO_KEY, 'BFF', '2024/10/27')
        .addRelatedItems(Keys.APIS_GATEWAY)
    ],
    [Keys.ESTRATEGIAS_DESARROLLO_DDD_MADURITY, new Referencia('https://medium.com/unil-ci-software-engineering/maturity-model-for-clean-ddd-b55c4b06efcb', 'Madurez de DDD', ESTRATEGIAS_DESARROLLO_KEY, 'Madurez de DDD', '2025/02/02')
        .addRelatedItems(Keys.APIS_MADURITY, Keys.POO_PILARES, Keys.BUENAS_PRACTICAS_DEMETER, Keys.PRINCIPIOS_SOLID, Keys.PEOPLE_LANGUAGE_UBICUOS, Keys.POO_DESIGN_BY_CONTRACT_PARTS, Keys.BUILD_ERRORS_AND_EXCEPTIONS)
    ],
    [Keys.ESTRATEGIAS_DESARROLLO_VERTICAL, new Referencia('https://medium.com/ssense-tech/vertical-software-development-495b73f7fcdf', 'Vertical Development', ESTRATEGIAS_DESARROLLO_KEY, 'Vertical Development', '2025/06/30')
        .addRelatedItems(Keys.METODOLOGIAS_AGILES, Keys.AGILES_MANIFEST_AGIL, Keys.AGILES_MANIFEST_PRINCIPLES_AGIL, Keys.METODOLOGIAS_SCRUM, Keys.ARQUITECTURAS_IMPL_CAPAS, Keys.ARQUITECTURAS_IMPL_HEXAGONAL, Keys.META_ESTRUCTURAS_LAYERS_SOFTWARE, Keys.USER_HISTORIES_PARTS, Keys.CALIDAD_CODE_REVIEWS)
    ]
]);

export const FRAMEWORKS_KEY = 'Frameworks';
export const FRAMEWORKS_REF = new Map<string, Referencia>([
    [Keys.FRAMEWORKS_FRAMEWORKS, new Referencia('https://aws.amazon.com/es/what-is/framework/', '¿ Que es un framework ?', FRAMEWORKS_KEY, '¿ Que es un framework ?', '2021/01/14', '2026/07/04')],
    [Keys.FRAMEWORKS_CASE, new Referencia('https://www.geeksforgeeks.org/software-engineering/software-engineering-case-tool-and-its-scope/', 'Herramientas CASE', FRAMEWORKS_KEY, 'Herramientas CASE', '2025/08/02', '2026/07/04')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_SDLC)
    ],
    [Keys.FRAMEWORKS_IOC, new Referencia('https://medium.com/all-you-need-is-clean-code/inversi%C3%B3n-de-control-principio-de-hollywood-dont-call-us-we-ll-call-you-179e9c70e3d0', 'Inversión de Control', FRAMEWORKS_KEY, 'Inversión de Control', '2021/01/19', '2026/07/18')
        .addRelatedItems(Keys.PRINCIPIOS_HOLLYWOOD, Keys.PRINCIPIOS_DIP, Keys.PATRONES_DESGLOSE_GOF)
    ],
    [Keys.FRAMEWORKS_IOD, new Referencia('https://www.arquitecturajava.com/el-patron-de-inyeccion-de-dependencia/', 'Inyección de Dependencias', FRAMEWORKS_KEY, 'Inyección Dependencias', '2021/01/19', '2024/06/09')
        .addRelatedItems(Keys.PRINCIPIOS_HOLLYWOOD, Keys.PRINCIPIOS_DIP)
    ],
    [Keys.FRAMEWORKS_SCAFFOLDING, new Referencia('https://medium.com/@srinathsrs104/scaffolding-54ac4e47e133', 'Creación automatica de codigo', FRAMEWORKS_KEY, 'Scaffolding', '2023/12/27', '2025/07/13')
        .addRelatedItems(Keys.META_ESTRUCTURAS_VERTICAL_AND_HORIZONTAL, Keys.PERSISTENCY_CRUD, Keys.MALAS_PRACTICAS_OVER_ENGINEERING)
        .addMoreReferences('https://testmetry.com/scaffolding-in-software-testing/')
    ],
    [Keys.FRAMEWORKS_IOD_SPRING, new Referencia('https://medium.com/@priyaroul99/what-is-constructor-injection-and-why-should-you-use-it-in-spring-bdb3e1857c58', 'Inyección de Dependencias en Spring', FRAMEWORKS_KEY, 'IoD Spring', '2023/12/02')],
    [Keys.FRAMEWORKS_SPRING_ANNOTATIONS, new Referencia('https://medium.com/@sharmapraveen91/comprehensive-guide-to-spring-annotations-under-the-hood-working-43e9570002c4', 'Anotaciones de Spring', FRAMEWORKS_KEY, 'Anotaciones de Spring', '2026/01/13')
        .addRelatedItems(Keys.META_CARACTERISTICAS_ANOTATIONS, Keys.PATRONES_DESGLOSE_GOF, Keys.PERSISTENCY_CRUD, Keys.ARQUITECTURAS_IMPL_MVC, Keys.APIS_REST_FULL, Keys.PATRONES_ADVANCED_PERSISTENCE_PATTERNS, Keys.META_ESTRUCTURAS_LAYERS_SOFTWARE, Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION)
        .addMoreReferences('https://www.geeksforgeeks.org/springboot/spring-boot-annotations/', 'https://www.baeldung.com/spring-qualifier-annotation')
    ],
    [Keys.FRAMEWORKS_SPRING_JPA_RELATIONS, new Referencia('https://medium.com/@gaddamnaveen192/i-reviewed-100-spring-boot-projects-these-7-jpa-patterns-appeared-everywhere-5d4fc67db258', 'JPA Relations', FRAMEWORKS_KEY, 'JPA Relations', '2026/06/29')
        .addRelatedItems(Keys.PERSISTENCY_HOW_NORMALIZATION, Keys.PERSISTENCY_INTERMEDIATE_ORM, Keys.PERSISTENCY_INTERMEDIATE_DATA_MODELING, Keys.PERSISTENCY_INTERMEDIATE_N_1_SELECTS)
        .addMoreReferences('https://medium.com/@chikim79/ultimate-best-practices-guide-for-jpa-hibernate-relationship-mappings-cb4c02917e0e', 'https://vladmihalcea.com/14-high-performance-java-persistence-tips/')
    ],
    [Keys.FRAMEWORKS_CODE_STRUCTURE, new Referencia('https://medium.com/@akintopbas96/spring-boot-code-structure-package-by-layer-vs-package-by-feature-5331a0c911fe', 'Paquetes por capas Vs funcionalidad', FRAMEWORKS_KEY, 'Estructura, Vertical Slice', '2024/05/18', '2025/07/13')
        .addRelatedItems(Keys.META_ESTRUCTURAS_VERTICAL_AND_HORIZONTAL, Keys.POO_POO, Keys.ARQUITECTURAS_IMPL_CAPAS, Keys.ESTRATEGIAS_DESARROLLO_SCREAMING_DESIGN, Keys.ARQUITECTURAS_IMPL_MONOLITOS, Keys.MICROSERVICES_ARQUITECTURAS)
        .addMoreReferences('https://antondevtips.com/blog/vertical-slice-architecture-the-best-ways-to-structure-your-project', 'https://medium.com/mr-plan-publication/vertical-slice-architecture-software-architecture-part-5-102db9331d16')
    ],
    [Keys.FRAMEWORKS_TRANSACTIONAL_I, new Referencia('https://codefarm0.medium.com/beginners-guide-to-transactional-in-spring-boot-18a04e2a84bb', 'Spring Transactional I', FRAMEWORKS_KEY, 'Spring Transactional I', '2025/12/27')
        .addRelatedItems(Keys.PERSISTENCY_ACID, Keys.PATRONES_ADVANCED_PERSISTENCE_PATTERNS, Keys.META_CARACTERISTICAS_ANOTATIONS, Keys.PARADIGMAS_ASPECTOS, Keys.BUILD_CALLS_AND_INVOCATION, Keys.PERSISTENCY_ADVANCED_MVCC, Keys.PERSISTENCY_ADVANCED_LOCKING)
        .addMoreReferences('https://codefarm0.medium.com/spring-transaction-internals-what-really-happens-under-the-hood-175b09a32db8', 'https://codefarm0.medium.com/deep-dive-into-transaction-propagation-and-isolation-levels-in-spring-boot-a25acd1ffd3b', 'https://medium.com/@pudarimadhavi99/the-dark-side-of-transactional-in-spring-boot-exposed-b4967c2ae166')
    ],
    [Keys.FRAMEWORKS_TRANSACTIONAL_II, new Referencia('https://codefarm0.medium.com/what-are-nested-transactions-in-spring-boot-while-using-transactional-1ad9957e0b9a', 'Spring Transactional II', FRAMEWORKS_KEY, 'Spring Transactional II', '2025/12/27')
        .addRelatedItems(Keys.ANALISIS_TYPE_EVENTS, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRANSACTIONS, Keys.PATRONES_ADVANCED_PERSISTENCE_PATTERNS, Keys.META_ESTRUCTURAS_SCOPE, Keys.PERSISTENCY_ADVANCED_CONSISTENCY, Keys.BUILD_ERRORS_AND_EXCEPTIONS)
        .addMoreReferences('https://codefarm0.medium.com/top-spring-boot-transaction-interview-questions-c872fb800120', 'https://dev.to/haraf/understanding-transactioneventlistener-in-spring-boot-use-cases-real-time-examples-and-4aof', 'https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html')
    ],
    [Keys.FRAMEWORKS_HIDDEN_LAYERS, new Referencia('https://medium.com/javarevisited/you-call-response-getbody-and-think-youre-done-you-re-not-even-close-ceb5ed2b7e74', 'Capas ocultas I', FRAMEWORKS_KEY, 'Hidden Layers I', '2026/05/30')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_CAPAS, Keys.META_ESTRUCTURAS_LAYERS_SOFTWARE, Keys.HARDWARE_MODEL_OSI)
    ]
]);

export const GIT_KEY = 'Git';
export const GIT_REF = new Map<string, Referencia>([
    [Keys.GIT_INTRODUCTION, new Referencia('https://git-scm.com/book/es/v2/Inicio---Sobre-el-Control-de-Versiones-Acerca-del-Control-de-Versiones', 'Introducción a Git', GIT_KEY, 'Introducción Git', '2025/12/09', '2026/11/20')
        .addRelatedItems(Keys.SECURITY_HASHING_ENCRYPTION, Keys.SECURITY_CHECKSUM_FINGERPRINT, Keys.META_CARACTERISTICAS_META_DATOS)
        .addMoreReferences('https://git-scm.com/book/es/v2/Inicio---Sobre-el-Control-de-Versiones-Fundamentos-de-Git')
    ],
    [Keys.GIT_STRUCTURE_AND_CONCEPTS, new Referencia('https://alexhost.com/es/faq/git-repository-structure/', 'Estructura Basica GIT', GIT_KEY, 'Estructura Basica', '2024/12/13', '2025/12/09')],
    [Keys.GIT_REPOSITORIES, new Referencia('https://git-scm.com/book/es/v2/Fundamentos-de-Git-Trabajar-con-Remotos', 'Repositorios Remotos y Locales', GIT_KEY, 'Repositorios', '2021/03/15', '2026/11/20')
        .addMoreReferences('https://git-scm.com/book/es/v2/Git-en-entornos-distribuidos-Flujos-de-trabajo-distribuidos')
    ],
    [Keys.GIT_BRANCHS, new Referencia('https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Procedimientos-B%C3%A1sicos-para-Ramificar-y-Fusionar', 'Manejo de ramas', GIT_KEY, 'Ramas', '2021/03/15')],
    [Keys.GIT_PROTOCOLS, new Referencia('https://git-scm.com/book/es/v2/Git-en-el-Servidor-Los-Protocolos', 'Comunicación entre repositorios', GIT_KEY, 'Protocolos', '2021/03/15')],
    [Keys.GIT_VERSIONS, new Referencia('https://git-scm.com/book/es/v2/Git-en-entornos-distribuidos-Manteniendo-un-proyecto', 'Versiones mediante etiquetas', GIT_KEY, 'Versiones y tags', '2021/03/15')],
    [Keys.GIT_FORKS, new Referencia('https://git-scm.com/book/es/v2/GitHub-Participando-en-Proyectos', 'Solicitudes a otros proyectos', GIT_KEY, 'Forks y Pull requests', '2021/03/15')],
    [Keys.GIT_STASH_AND_STATUS, new Referencia('https://git-scm.com/book/es/v2/Herramientas-de-Git-Guardado-r%C3%A1pido-y-Limpieza', 'Estados de trabajo', GIT_KEY, 'Stash y Status', '2021/03/15', '2026/11/14')
        .addRelatedItems(Keys.META_ESTRUCTURAS_ESTRUCTURAS_DATOS_II)
        .addMoreReferences('https://www.baeldung.com/ops/git-assume-unchanged-skip-worktree')
    ],
    [Keys.GIT_MERGE, new Referencia('https://git-scm.com/book/es/v2/Herramientas-de-Git-Fusi%C3%B3n-Avanzada', 'Union de ramas', GIT_KEY, 'Merge', '2021/03/15')],
    [Keys.GIT_ATRIBUTOS, new Referencia('https://git-scm.com/book/es/v2/Personalizaci%C3%B3n-de-Git-Git-Attributes', 'Personalización y acciones por defecto', GIT_KEY, 'Atributos', '2021/06/06')],
    [Keys.GIT_MIGRACION, new Referencia('https://git-scm.com/book/es/v2/Git-y-Otros-Sistemas-Migraci%C3%B3n-a-Git', 'Migración entre sistemas y otras acciones', GIT_KEY, 'Entresijos', '2021/03/15')],
    [Keys.GIT_FLOW, new Referencia('https://aprendegit.com/que-es-git-flow/', 'Flujo de trabajo con Git', GIT_KEY, 'Git flow', '2021/03/16')],
    [Keys.GIT_COMMITS_PRACTICES, new Referencia('https://codigofacilito.com/articles/41', 'Buenas practicas & commits atomicos', GIT_KEY, 'Buenas Practicas', '2021/03/16', '2026/04/01')
        .addRelatedItems(Keys.VERSIONAMIENTO_CHANGELOG)
        .addMoreReferences('https://www.freshconsulting.com/insights/blog/atomic-commits/', 'https://midu.dev/buenas-practicas-escribir-commits-git/')
    ],
    [Keys.GIT_BRANCHS_STRATEGIES, new Referencia('https://www.virtusway.com/es/workflows-strategies-for-working-with-git.html', 'Estrategias de Ramificación', GIT_KEY, 'Ramificación', '2023/07/18', '2024/06/26')],
    [Keys.GIT_MONO_REPO, new Referencia('https://monorepo.tools/#understanding-monorepos', 'Mono Repo', GIT_KEY, 'Mono Repo', '2023/09/05')],
    [Keys.GIT_PULL_REQUESTS_TOXIC, new Referencia('https://devinterrupted.substack.com/p/the-11-types-of-toxic-pull-requests', 'Pull Requests Toxicos', GIT_KEY, 'Pull Requests Toxicos', '2023/09/17')],
    [Keys.GIT_REBASE_MERGE_SQUASH, new Referencia('https://medium.com/@shikha.ritu17/git-rebase-vs-merge-vs-squash-choosing-the-right-strategy-for-version-control-a9c9bb97040e', 'Rebase Vs Merge Vs Squash', GIT_KEY, 'Rebase/Merge/Squash', '2024/06/26')],
    [Keys.GIT_DEPURATION, new Referencia('https://git-scm.com/book/es/v2/Ap%C3%A9ndice-C:-Comandos-de-Git-Depuraci%C3%B3n', 'Depuración y Historial con Git', GIT_KEY, 'Depuración/Historial', '2025/12/09')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_DEBUGGING, Keys.META_ESTRUCTURAS_REGEX)
        .addMoreReferences('https://git-scm.com/book/es/v2/Ap%c3%a9ndice-C:-Comandos-de-Git-Inspecci%c3%b3n-y-Comparaci%c3%b3n')
    ],
    [Keys.GIT_ERRORS, new Referencia('https://medium.com/@vndpal/7-git-mistakes-even-senior-engineers-make-and-how-to-fix-them-32cbb1b2f90f', 'Errores a evitar en Git', GIT_KEY, 'Errores al usar Git', '2025/01/02', '2026/11/20')
        .addRelatedItems(Keys.VERSIONAMIENTO_CHANGELOG, Keys.CD_CI_RULES, Keys.TESTING_BUG, Keys.CALIDAD_CODE_REVIEWS)
        .addMoreReferences('https://rewind.com/blog/how-to-restore-deleted-branch-commit-git-reflog/')
    ]
]);

export const USER_HISTORIES_KEY = 'Historias-Usuario';
export const USER_HISTORIES_REF = new Map<string, Referencia>([
    [Keys.USER_HISTORIES_USER_HISTORIES, new Referencia('https://apiumhub.com/es/tech-blog-barcelona/como-escribir-buenas-historias-de-usuario/', '¿ Que son las HU ?', USER_HISTORIES_KEY, '¿ Que son las HU ?', '2024/04/28')],
    [Keys.USER_HISTORIES_OBJECTIVES, new Referencia('https://apiumhub.com/es/tech-blog-barcelona/como-escribir-buenas-historias-de-usuario/', '¿ Que busca una HU ?', USER_HISTORIES_KEY, '¿ Que busca una HU ?', '2024/04/28')],
    [Keys.USER_HISTORIES_PARTS, new Referencia('https://apiumhub.com/es/tech-blog-barcelona/como-escribir-buenas-historias-de-usuario/', 'Partes de una HU', USER_HISTORIES_KEY, 'Partes', '2021/02/07')],
    [Keys.USER_HISTORIES_INVEST, new Referencia('https://apiumhub.com/es/tech-blog-barcelona/como-escribir-buenas-historias-de-usuario/', 'Criterio INVEST', USER_HISTORIES_KEY, 'INVEST', '2021/02/07')],
    [Keys.USER_HISTORIES_SMART, new Referencia('https://asana.com/es/resources/smart-goals', 'Criterio SMART', USER_HISTORIES_KEY, 'SMART', '2021/06/06', '2024/09/28')],
    [Keys.USER_HISTORIES_3C, new Referencia('https://julibetancur.blog/tag/tres-c/', 'Card-Conversación-Confirmación', USER_HISTORIES_KEY, 'Las 3 C', '2021/05/23')],
    [Keys.USER_HISTORIES_GHERKIN, new Referencia('https://blog.thiga.co/es/gherkin/', 'Definición de los criterios de aceptación', USER_HISTORIES_KEY, 'Gherkin', '2021/05/23')],
    [Keys.USER_HISTORIES_DESCOMPOSICION, new Referencia('https://www.javiergarzas.com/2012/05/descomponer-historias-de-usuario-en-tareas-1.html', 'Descomposición en tareas', USER_HISTORIES_KEY, 'Descomposición', '2021/06/14')],
    [Keys.USER_HISTORIES_STORY_POINTS, new Referencia('https://ronjeffries.com/articles/019-01ff/story-points/Index.html', 'Puntos de Historia', USER_HISTORIES_KEY, 'Puntos', '2022/09/13')],
    [Keys.USER_HISTORIES_USE_CASE_REQUISITOS, new Referencia('http://www.angellozano.com/requisitos-del-sistema-vs-casos-uso-vs-historias-usuario/', 'HU Vs Casos de uso', USER_HISTORIES_KEY, 'Hu Vs Casos de Uso', '2023/05/03')],
    [Keys.USER_HISTORIES_FORMATS, new Referencia('https://www.linkedin.com/posts/jgarzas_agilidad-bdd-hdd-activity-7178798486358802434-ZK5i/', 'HU Formatos alternativos', USER_HISTORIES_KEY, 'Formatos alternativos', '2024/04/28')],
    [Keys.USER_HISTORIES_ESTIMATIONS, new Referencia('https://www.linkedin.com/posts/jgarzas_las-3-familias-de-estimacion-agil-javier-activity-7231351751667310592-To3O/', 'Estimación Agil', USER_HISTORIES_KEY, 'Estimación Agil', '2024/09/28')],
    [Keys.USER_HISTORIES_DOR_DOD, new Referencia('https://www.linkedin.com/pulse/historias-de-usuario-dor-y-dod-clave-para-la-del-remedios-d%C3%ADaz/', 'Definition Of Done & Definition Of Ready', USER_HISTORIES_KEY, 'DoR & DoD', '2024/12/29')]
]);

export const MALAS_PRACTICAS_KEY = 'Malas-Practicas';
export const MALAS_PRACTICAS_REF = new Map<string, Referencia>([
    [Keys.MALAS_PRACTICAS_CALLBACK_HELL, new Referencia('https://dev.to/shameel/callback-callback-hell-promise-chaining-and-asyncawait-in-javascript-120i', 'Cadena de llamados asincronos', MALAS_PRACTICAS_KEY, 'Callback Hell', '2021/01/13', '2025/04/05')],
    [Keys.MALAS_PRACTICAS_CONTRA_CALIDAD, new Referencia('https://softgrade.mx/5-causas-afectan-la-calidad-software/', 'En contra de la calidad', MALAS_PRACTICAS_KEY, 'Contra la calidad', '2021/01/15', '2025/10/05')
        .addRelatedItems(Keys.AGILES_ESTIMATION_LAWS, Keys.REQUISITOS_BUSINESS_VALUE, Keys.PATRONES_GOF)
    ],
    [Keys.MALAS_PRACTICAS_CONTRA_GESTION, new Referencia('https://asana.com/es/resources/why-projects-fail', 'En contra de la gestión', MALAS_PRACTICAS_KEY, 'Contra la gestion', '2021/01/15', '2026/07/13')
        .addRelatedItems(Keys.TESTING_TRIANGULO, Keys.PEOPLE_GESTION_EXPECTATIVAS)
        .addMoreReferences('https://www.pwc.com/my/en/perspective/workforce/190724-the-rise-of-value-management-office.html')
    ],
    [Keys.MALAS_PRACTICAS_CONTRA_AGILIDAD, new Referencia('https://giovannycifuentes.com/los-6-antipatrones-en-la-adopcion-de-agilidad-que-los-lideres-deberian-conocer/', 'En contra de las metodologias agiles', MALAS_PRACTICAS_KEY, 'Contra la Agilidad', '2023/02/25')],
    [Keys.MALAS_PRACTICAS_CONTRA_SCRUM, new Referencia('https://blog.palo-it.com/es/antipatrones-comunes-en-scrum', 'Malas practicas en SCRUM', MALAS_PRACTICAS_KEY, 'Contra SCRUM', '2023/05/01')],
    [Keys.MALAS_PRACTICAS_DEATH_BY_MICROSERVICES, new Referencia('https://renegadeotter.com/2023/09/10/death-by-a-thousand-microservices.html', 'Muerte por Microservicios', MALAS_PRACTICAS_KEY, 'Muerte por Microservicios', '2023/09/14')
        .addRelatedItems(Keys.OBSERVABILIDAD_OBSERVABILITY)
    ],
    [Keys.MALAS_PRACTICAS_ANTI_PATRONES_ARQUITECTURAS, new Referencia('https://lab.scub.net/architecture-anti-patterns-the-dark-side-of-the-architect-d9265b52d997', 'Antipatrones en Arquitecturas', MALAS_PRACTICAS_KEY, 'Contra Arquitecturas', '2024/09/07')],
    [Keys.MALAS_PRACTICAS_ANEMIC_DOMAIN, new Referencia('https://martinfowler.com/bliki/AnemicDomainModel.html', 'Dominio Anemico', MALAS_PRACTICAS_KEY, 'Dominio Anemico', '2024/05/08')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_DDD)
    ],
    [Keys.MALAS_PRACTICAS_TRAIN_WECKS, new Referencia('https://www.thinkcode.se/blog/2011/12/30/how-many-train-wrecks-are-lurking-in-your-code', 'Accidentes de trenes', MALAS_PRACTICAS_KEY, 'Accidentes de trenes', '2024/05/22', '2024/10/12')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_DEMETER, Keys.POO_PILARES)
    ],
    [Keys.MALAS_PRACTICAS_OVER_ENGINEERING, new Referencia('https://vtsen.hashnode.dev/dry-kiss-and-yagni-to-avoid-over-engineering-trap', 'Sobreingenieria', MALAS_PRACTICAS_KEY, 'Sobreingenieria', '2025/05/20')
        .addRelatedItems(Keys.META_CARACTERISTICAS_GENERICS, Keys.POO_HERENCIA_COMPOSICION, Keys.PRINCIPIOS_SOLID, Keys.BUENAS_PRACTICAS_INDIRECTION)
    ],
    [Keys.MALAS_PRACTICAS_BOOLEAN_TRAP, new Referencia('https://read.engineerscodex.com/p/the-boolean-trap', 'Boolean Trap', MALAS_PRACTICAS_KEY, 'Boolean Trap', '2026/03/22')
        .addRelatedItems(Keys.POO_ENUMS, Keys.EJECUCION_FEATURE_FLAGS, Keys.POO_COUPLING_AND_COHESION, Keys.PRINCIPIOS_SOLID)
        .addMoreReferences('https://martinfowler.com/bliki/FlagArgument.html')
    ],
    [Keys.MALAS_PRACTICAS_LOG_AND_THROW, new Referencia('https://stackoverflow.com/questions/6639963/why-is-log-and-throw-considered-an-anti-pattern', 'Log & Throw', MALAS_PRACTICAS_KEY, 'Log & Throw', '2026/07/13')
        .addRelatedItems(Keys.META_ESTRUCTURAS_LOGS, Keys.META_CARACTERISTICAS_EXCEPTIONS, Keys.BUENAS_PRACTICAS_DEBUGGING, Keys.OBSERVABILIDAD_MONITORING_AND_ALERTS)
        .addMoreReferences('https://signoz.io/guides/throw-exception-vs-logging/')
    ],
    [Keys.MALAS_PRACTICAS_COMPLEJIDAD_ACCIDENTAL, new Referencia('https://ingenieriadesoftware.es/complejidad-esencial-accidental-proyecto-software/', 'Complejidad Accidental', MALAS_PRACTICAS_KEY, 'Complejidad Accidental', '2026/09/19')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_COMPLEJIDAD_COGNITIVA, Keys.BUENAS_PRACTICAS_COMPLEJIDAD, Keys.META_ESTRUCTURAS_SISTEMAS_COMPLEJOS, Keys.LEYES_SILVER_BULLETS, Keys.LEYES_LEHMAN, Keys.BUENAS_PRACTICAS_COMPLEJIDAD_ALGORITMICA)
    ]
]);

export const META_CARACTERISTICAS_KEY = 'Meta-Caracteristicas';
export const META_CARATERISTICAS_REF = new Map<string, Referencia>([
    [Keys.META_CARACTERISTICAS_META_DATOS, new Referencia('https://blog.powerdata.es/el-valor-de-la-gestion-de-datos/que-son-los-metadatos-y-cual-es-su-utilidad', '¿ Que son los metadatos ?', META_CARACTERISTICAS_KEY, 'Meta data', '2021/06/17', '2024/06/15')],
    [Keys.META_CARACTERISTICAS_META_CLASE, new Referencia('https://quesignificado.org/que-es-una-metaclase/', '¿ Que es una meta clase ?', META_CARACTERISTICAS_KEY, 'Meta Clase', '2021/06/17', '2025/05/12')
        .addRelatedItems(Keys.POO_POO, Keys.TESTING_MOCKS)
    ],
    [Keys.META_CARACTERISTICAS_ASSERTS, new Referencia('https://www.adictosaltrabajo.com/2016/01/07/haz-tu-codigo-mas-fiable-con-asserts/', 'Comprobaciones del codigo', META_CARACTERISTICAS_KEY, 'Aserciones', '2021/06/17', '2025/05/12')],
    [Keys.META_CARACTERISTICAS_EXCEPTIONS, new Referencia('https://universidad-de-los-andes.gitbooks.io/fundamentos-de-programacion/content/Nivel4/5_ManejoDeLasExcepciones.html', 'Excepciones', META_CARACTERISTICAS_KEY, 'Excepciones', '2021/06/17')],
    [Keys.META_CARACTERISTICAS_CACHE, new Referencia('https://www.linkedin.com/posts/vinoth-nagarajan-573909337_java-springboot-caching-share-7493214103818194944-6k0h/', 'Tipos de Cache', META_CARACTERISTICAS_KEY, 'Tipos de Cache', '2021/07/19', '2026/10/11')
        .addRelatedItems('https://www.geeksforgeeks.org/system-design/types-of-cache/')
    ],
    [Keys.META_CARACTERISTICAS_ARGUMENTS, new Referencia('https://picodotdev.github.io/blog-bitix/2021/01/en-java-los-argumentos-se-pasan-por-valor-o-por-referencia/', 'Argumentos por valor y por referencia', META_CARACTERISTICAS_KEY, 'Argumentos', '2021/08/08', '2025/05/12')
        .addRelatedItems(Keys.POO_INMUTABILITY)
    ],
    [Keys.META_CARACTERISTICAS_ORTHOGONALITY, new Referencia('https://www.freecodecamp.org/news/orthogonality-in-software-engineering', 'Ortogonalidad', META_CARACTERISTICAS_KEY, 'Ortogonalidad', '2021/11/04', '2025/05/12')
        .addRelatedItems(Keys.ANALISIS_COHESERS_DECOUPLERS)
        .addMoreReferences('https://qastack.mx/programming/1527393/what-is-orthogonality')
    ],
    [Keys.META_CARACTERISTICAS_BOILER_PLATE, new Referencia('https://www.freecodecamp.org/news/whats-boilerplate-and-why-do-we-use-it-let-s-check-out-the-coding-style-guide-ac2b6c814ee7/', 'Boiler Plate (codigo repetitivo)', META_CARACTERISTICAS_KEY, 'BoilerPlate', '2021/12/16')],
    [Keys.META_CARACTERISTICAS_RAW_TYPES, new Referencia('https://stackoverflow.com/questions/2770321/what-is-a-raw-type-and-why-shouldnt-we-use-it/', 'Tipos Crudos', META_CARACTERISTICAS_KEY, 'Tipos crudos', '2022/04/21', '2025/02/09')],
    [Keys.META_CARACTERISTICAS_GENERICS, new Referencia('https://medium.com/@aqilzeka99/mastering-generics-in-java-interview-questions-571232c02af9', 'Genericos', META_CARACTERISTICAS_KEY, 'Genericos', '2023/12/28', '2024/12/01')
        .addMoreReferences('https://medium.com/@AlexanderObregon/java-generics-type-safety-and-performance-a0864ca72a5a')
    ],
    [Keys.META_CARACTERISTICAS_ANOTATIONS, new Referencia('https://vaheaslanyan7.medium.com/the-java-interview-prep-handbook-50-questions-solved-code-examples-62fed44e3e6a', 'Anotaciones', META_CARACTERISTICAS_KEY, 'Anotaciones', '2024/06/30')
        .addRelatedItems(Keys.FRAMEWORKS_FRAMEWORKS, Keys.META_ESTRUCTURAS_DEPRECATION)
    ],
    [Keys.META_CARACTERISTICAS_TYPE_ERASURE, new Referencia('https://www.baeldung.com/java-type-erasure', 'Borrado de Tipos', META_CARACTERISTICAS_KEY, 'Borrado de Tipos', '2024/11/15')
        .addRelatedItems(Keys.VERSIONAMIENTO_BACKWARD_AND_BREAKING_CHANGES)
    ],
    [Keys.META_CARACTERISTICAS_TIPOS, new Referencia('https://wiki.uqbar.org/wiki/articles/esquemas-de-tipado.html', 'Sistema de Tipos', META_CARACTERISTICAS_KEY, 'Tipos', '2025/02/03')
        .addRelatedItems(Keys.PARADIGMAS_PARADIGMA_SCRIPTING, Keys.POO_POLIMORFISMO)
    ]
]);

export const META_ESTRUCTURAS_KEY = 'Meta-Estructuras';
export const META_ESTRUCTURAS_REF = new Map<string, Referencia>([
    [Keys.META_ESTRUCTURAS_SCOPE, new Referencia('https://codingornot.com/ambito-o-scope-en-programacion', 'Scope o Ambito', META_ESTRUCTURAS_KEY, 'Scope', '2021/04/04', '2025/02/08')
        .addRelatedItems(Keys.EJECUCION_OBJECT_CREATION)
    ],
    [Keys.META_ESTRUCTURAS_PRECEDENCIA, new Referencia('https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Operator_Precedence', 'Precedencia y jerarquia de operaciones', META_ESTRUCTURAS_KEY, 'Precedencia', '2021/04/04', '2025/07/03')],
    [Keys.META_ESTRUCTURAS_VERTICAL_AND_HORIZONTAL, new Referencia('https://xurxodev.com/vertical-scile/', 'Organización de un proyecto', META_ESTRUCTURAS_KEY, 'Organización', '2021/07/19')],
    [Keys.META_ESTRUCTURAS_LAYERS_SOFTWARE, new Referencia('https://www.linkedin.com/posts/brijpandeyji_building-software-at-scale-requires-a-clear-activity-7276459295502655488-dLTk/', 'Capas del Software', META_ESTRUCTURAS_KEY, 'Capas del Software', '2024/12/22')
        .addRelatedItems(Keys.APIS_REST_VS_MESSAGING, Keys.PERSISTENCY_DBMS, Keys.WEB_USER_INTERFACE, Keys.CONTENEDORES_DOCKER, Keys.ANALISIS_MODEL_DOMAIN)
    ],
    [Keys.META_ESTRUCTURAS_REGEX, new Referencia('https://jarroba.com/busqueda-de-patrones-expresiones-regulares/', 'Expresiones Regulares(regex)', META_ESTRUCTURAS_KEY, 'Expresiones Regulares', '2021/08/08', '2025/02/08')
        .addRelatedItems(Keys.COMPILACION_ELEMENTS_COMPILATOR, Keys.UML_STATES)
    ],
    [Keys.META_ESTRUCTURAS_ESTRUCTURAS_DATOS_I, new Referencia('https://medium.com/techwomenc/estructuras-de-datos-a29062de5483', 'Estructuras de datos I', META_ESTRUCTURAS_KEY, 'Estructuras de datos I', '2021/12/20')],
    [Keys.META_ESTRUCTURAS_ESTRUCTURAS_DATOS_II, new Referencia('https://ai.plainenglish.io/data-structures-how-computers-store-and-organize-data-the-backbone-5f0576b3150c', 'Estructuras de datos II', META_ESTRUCTURAS_KEY, 'Estructuras de datos II', '2023/02/05', '2025/12/26')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_COMPLEJIDAD_ALGORITMICA)
        .addMoreReferences('https://medium.com/@noahblogwriter2025/the-12-data-structures-every-developer-should-master-before-an-interview-a5be06a5c71d')
    ],
    [Keys.META_ESTRUCTURAS_SEARCH_AND_SORT, new Referencia('https://medium.com/edureka/data-structures-algorithms-in-java-d27e915db1c5', 'Algoritmos, Busqueda & Ordenación', META_ESTRUCTURAS_KEY, 'Busqueda & Ordenación', '2025/02/08')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_COMPLEJIDAD_COGNITIVA, Keys.BUENAS_PRACTICAS_COMPLEJIDAD_ALGORITMICA, Keys.ANALISIS_ALGORITHMS)
    ],
    [Keys.META_ESTRUCTURAS_HOMOICONICIDAD, new Referencia('https://es.wikipedia.org/wiki/Homoiconicidad', 'Homoiconicidad', META_ESTRUCTURAS_KEY, 'Homoiconicidad', '2022/02/08')],
    [Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS, new Referencia('http://fisicotronica.com/maquina-de-estados-nos-referimos/', 'Maquinas de estados', META_ESTRUCTURAS_KEY, 'Maquina de estados', '2022/03/03', '2025/04/20')
        .addRelatedItems(Keys.COMPILACION_AUTOMATAS)
    ],
    [Keys.META_ESTRUCTURAS_SISTEMAS_COMPLEJOS, new Referencia('https://www.researchgate.net/figure/Figura-2-Caracteristicas-basicas-de-los-sistemas-complejos-Comportamiento-impredecible_fig1_262437348', 'Complejidad inherente al sistema', META_ESTRUCTURAS_KEY, 'Sistemas Complejos', '2022/03/14', '2025/03/18')],
    [Keys.META_ESTRUCTURAS_FUNCIONES_LAMBDA, new Referencia('https://www.tokioschool.com/noticias/expresiones-lambda-uso-programacion-aplicaciones/', 'Funciones Lambda', META_ESTRUCTURAS_KEY, 'Funciones lambda', '2022/04/23', '2025/07/03')
        .addRelatedItems(Keys.POO_INMUTABILITY, Keys.PARADIGMAS_FUNCIONAL, Keys.BUILD_STREAMS)
        .addMoreReferences('https://stackchief.com/tutorials/The%20Ultimate%20Guide%20to%20Lambda%20Expressions%20in%20Java')
    ],
    [Keys.META_ESTRUCTURAS_VALUE_OBJECTS, new Referencia('https://medium.com/all-you-need-is-clean-code/value-objects-d4c24115fa69', 'Value Objects', META_ESTRUCTURAS_KEY, 'Value Objects', '2022/11/07')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_DDD)
    ],
    [Keys.META_ESTRUCTURAS_DYNAMIC_PROGAMING, new Referencia('https://www.spiceworks.com/tech/devops/articles/what-is-dynamic-programming/', 'Programacion Dinamica', META_ESTRUCTURAS_KEY, 'Programacion Dinamica', '2023/03/26')],
    [Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION, new Referencia('https://www.baeldung.com/cs/serialization-deserialization', 'Serialización y Deserialización', META_ESTRUCTURAS_KEY, 'Serializar & Deserializar I', '2023/05/31', '2026/03/29')
        .addRelatedItems(Keys.EJECUCION_REFLEXION, Keys.VERSIONAMIENTO_EVOLUTION_SCHEMA_AND_SCHEMA_REGISTRY)
        .addMoreReferences('https://levelup.gitconnected.com/the-hidden-cost-of-jackson-serialization-425612a4ac06')
    ],
    [Keys.META_ESTRUCTURAS_SERIALIZATION_FORMATS, new Referencia('https://blog.mbedded.ninja/programming/serialization-formats/a-comparison-of-serialization-formats/', 'Formatos de Serialización', META_ESTRUCTURAS_KEY, 'Serializar & Deserializar II', '2026/03/29')
        .addRelatedItems(Keys.HARDWARE_IO_BOUND_CPU_BOUND, Keys.ANALISIS_DATA_DATA_STORING, Keys.BUILD_VERBOSITY, Keys.APIS_REST_FULL)
        .addMoreReferences('https://celerdata.com/glossary/understanding-data-serialization-a-format-comparison-guide', 'https://pub.towardsai.net/from-json-to-toon-evolving-serialization-for-llms-60e99076f48c')
    ],
    [Keys.META_ESTRUCTURAS_DEPRECATION, new Referencia('https://digma.ai/deprecated-methods-in-java/', 'Deprecated (Obsolencia)', META_ESTRUCTURAS_KEY, 'Deprecated (Obsolencia)', '2024/06/15')
        .addRelatedItems(Keys.VERSIONAMIENTO_BACKWARD_AND_BREAKING_CHANGES, Keys.REFACTORING_LEGACY_CODE_I)
    ],
    [Keys.META_ESTRUCTURAS_LOGS, new Referencia('https://betterstack.com/community/guides/logging/log-levels-explained/', 'Logs', META_ESTRUCTURAS_KEY, 'Logs', '2025/01/29', '2025/02/02')
        .addRelatedItems(Keys.OBSERVABILIDAD_OBSERVABILITY, Keys.BUENAS_PRACTICAS_LOGGING, Keys.PEOPLE_NO_NEWS_GOOD_NEWS)
    ],
    [Keys.META_ESTRUCTURAS_QUEUES, new Referencia('https://github.com/joelparkerhenderson/queueing-theory', 'Teoria de Colas', META_ESTRUCTURAS_KEY, 'Teoria de Colas', '2025/09/07')
        .addRelatedItems(Keys.LEYES_LITTLE, Keys.SYSTEM_DESIGN_QUEUES)
    ],
    [Keys.META_ESTRUCTURAS_CONCEPTS_AI_I, new Referencia('https://medium.com/@gaddamnaveen192/from-tokens-to-agents-20-ai-concepts-every-developer-must-know-5105e0d25604', 'Conceptos IA I', META_ESTRUCTURAS_KEY, 'Conceptos IA I', '2026/10/17')
        .addRelatedItems(Keys.METODOLOGIAS_SPEC_DRIVEN_DEVELOPMENT, Keys.TESTING_ADVANCED_CAJA_NEGRA_CAJA_BLANCA, Keys.BUILD_SINTAXIS_SEMANTICA, Keys.NEURO_MARKETING_SEMANTICA_PRAGMATICA, Keys.PERSISTENCY_DB_TYPES)
        .addMoreReferences('https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents')
    ],
    [Keys.META_ESTRUCTURAS_CONCEPTS_AI_II, new Referencia('https://www.databricks.com/blog/ai-harness', 'Conceptos IA II', META_ESTRUCTURAS_KEY, 'Conceptos IA II', '2026/10/17')
        .addRelatedItems(Keys.POO_DESIGN_BY_CONTRACT, Keys.POO_DESIGN_BY_CONTRACT_PARTS, Keys.ESTRATEGIAS_DESARROLLO_SDLC_IA)
        .addMoreReferences('https://www.databricks.com/es/blog/what-is-ai-governance', 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents', 'https://docs.langchain.com/oss/python/langchain/human-in-the-loop')
    ]
]);

export const METODOLOGIAS_KEY = 'Metodologias';
export const METODOLOGIAS_REF = new Map<string, Referencia>([
    [Keys.METODOLOGIAS_AGILES, new Referencia('https://www.iebschool.com/blog/que-son-metodologias-agiles-agile-scrum/', '¿ Que son las metodologias agiles ?', METODOLOGIAS_KEY, 'Agiles', '2021/01/14', '2026/01/25')],
    [Keys.METODOLOGIAS_SCRUM, new Referencia('https://www.iebschool.com/blog/metodologia-scrum-agile-scrum/', 'Scrum', METODOLOGIAS_KEY, 'SCRUM', '2021/01/14')],
    [Keys.METODOLOGIAS_SCRUM_PRINCIPLES, new Referencia('https://rootstack.com/es/blog/los-pilares-del-scrum-claves-para-la-gestion-de-procesos', 'Principios Scrum', METODOLOGIAS_KEY, 'Principios Scrum', '2023/03/05')],
    [Keys.METODOLOGIAS_KANBAN, new Referencia('https://www.iebschool.com/blog/metodologia-kanban-agile-scrum/', 'Kanban', METODOLOGIAS_KEY, 'Kanban', '2021/01/15', '2025/06/30')
        .addRelatedItems(Keys.PRINCIPIOS_YAGNI)
    ],
    [Keys.METODOLOGIAS_ELEVATOR, new Referencia('https://www.iebschool.com/blog/las-claves-para-realizar-un-elevator-pitch-lean-startup/', 'Elevator Pitch & Kick Off', METODOLOGIAS_KEY, 'Elevator Pitch & Kick Off', '2021/01/15', '2026/10/20')
        .addMoreReferences('https://asana.com/es/resources/project-kickoff-meeting')
    ],
    [Keys.METODOLOGIAS_CANVAS, new Referencia('https://www.iebschool.com/blog/que-es-el-modelo-canvas-y-como-aplicarlo-a-tu-negocio-agile-scrum/', 'Canvas', METODOLOGIAS_KEY, 'Canvas', '2021/01/15')],
    [Keys.METODOLOGIAS_MODEL_BING_BANG, new Referencia('https://www.tutorialspoint.com/es/software_engineering/software_development_life_cycle.htm', 'Bing Bang', METODOLOGIAS_KEY, 'Bing Bang', '2024/10/10')],
    [Keys.METODOLOGIAS_CASCADA, new Referencia('https://www.ionos.es/digitalguide/paginas-web/desarrollo-web/el-modelo-en-cascada/', 'Cascada', METODOLOGIAS_KEY, 'Cascada', '2021/01/15')],
    [Keys.METODOLOGIAS_ESPIRAL, new Referencia('https://www.ionos.es/startupguide/productividad/modelo-en-espiral/', 'Espiral', METODOLOGIAS_KEY, 'Espiral', '2021/01/15')],
    [Keys.METODOLOGIAS_ITERATIVO, new Referencia('https://proyectosagiles.org/desarrollo-iterativo-incremental/', 'Iterativo-incremental', METODOLOGIAS_KEY, 'Iterativo-Incremental', '2021/01/15')],
    [Keys.METODOLOGIAS_MODEL_XP, new Referencia('https://openwebinars.net/blog/extreme-programming-que-es-y-como-aplicarlo/', 'Programación Extrema', METODOLOGIAS_KEY, 'XP', '2021/02/07', '2025/11/16')
        .addRelatedItems(Keys.PRINCIPIOS_DRY, Keys.ANALISIS_DATA_GOLDEN_RECORD, Keys.TESTING_QUALITY_ASSURANCE)
        .addMoreReferences('https://www.martinfowler.com/bliki/BeckDesignRules.html')
    ],
    [Keys.METODOLOGIAS_MODEL_V, new Referencia('https://www.linkedin.com/posts/alexxubyte_systemdesign-coding-interviewtips-activity-7241834626241949696-v5Se/', 'Modelo en V', METODOLOGIAS_KEY, 'Modelo V', '2021/03/17', '2024/10/10')],
    [Keys.METODOLOGIAS_RUP, new Referencia('https://rupmetodologia.blogspot.com/?view=sidebar', 'Proceso Racional Unificado', METODOLOGIAS_KEY, 'RUP', '2021/04/17', '2025/06/30')
        .addRelatedItems(Keys.UML_TYPES)
    ],
    [Keys.METODOLOGIAS_KAIZEN, new Referencia('https://www.movertis.com/blog/que-es-la-metodologia-kaizen', 'Kaizen', METODOLOGIAS_KEY, 'Kaizen', '2021/05/24', '2025/06/30')
        .addRelatedItems(Keys.AGILES_5S)
    ],
    [Keys.METODOLOGIAS_SCRUMBAN, new Referencia('https://www.atlassian.com/es/agile/project-management/scrumban', 'Scrumban', METODOLOGIAS_KEY, 'Scrumban', '2022/07/03', '2024/10/10')],
    [Keys.METODOLOGIAS_LEAN, new Referencia('https://www.obsbusiness.school/blog/lean-management-metodologia-origenes-y-principios', 'Lean management', METODOLOGIAS_KEY, 'Lean', '2024/12/01')],
    [Keys.METODOLOGIAS_SIX_SIGMA_HOSHIN_KANRI, new Referencia('https://www.linkedin.com/posts/pedroprh_mejoracontinua-lean-sixsigma-activity-7399077028039397377-Umrc/', 'Six Sigma - Hoshin Kanri', METODOLOGIAS_KEY, 'Six Sigma - Hoshin Kanri', '2025/11/30')
        .addRelatedItems(Keys.AGILES_5S, Keys.AGILES_MUDA, Keys.AGILES_MUDA_SOFTWARE)
    ],
    [Keys.METODOLOGIAS_SPEC_DRIVEN_DEVELOPMENT, new Referencia('https://www.augmentcode.com/guides/what-is-spec-driven-development', 'Spec-Driven Development', METODOLOGIAS_KEY, 'SDD', '2026/05/14')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_TDD, Keys.ESTRATEGIAS_DESARROLLO_BDD, Keys.TESTING_AAA_GWT, Keys.TESTING_TRIANGULO, Keys.METODOLOGIAS_CASCADA)
        .addMoreReferences('https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html', 'https://medium.com/@iamalvisng/spec-driven-development-is-waterfall-in-markdown-e2921554a600')
    ],
    [Keys.METODOLOGIAS_WITH_IA, new Referencia('https://www.linkedin.com/posts/jgarzas_metodolog%C3%ADas-despu%C3%A9s-de-scrum-en-tiempos-share-7526586157938278401-fpN5/', 'Metodologias post IA', METODOLOGIAS_KEY, 'Metodologias post IA', '2026/11/15')
        .addRelatedItems(Keys.VERSIONAMIENTO_LICENSES, Keys.ESTRATEGIAS_DESARROLLO_SDLC_IA, Keys.AGILES_MANIFEST_AGIL)
        .addMoreReferences('https://yuvalyeret.com/blog/is-spec-driven-development-a-step-forward-or-back-for-product-development/', 'https://thenewstack.io/agentic-development-cycle-framework/')
    ]
]);

export const NUBE_KEY = 'Nube';
export const NUBE_REF = new Map<string, Referencia>([
    [Keys.NUBE_NUBE, new Referencia('https://azure.microsoft.com/es-es/overview/what-are-private-public-hybrid-clouds/', 'Tipos de nube', NUBE_KEY, 'Tipos de nube', '2021/01/10')],
    [Keys.NUBE_IAAS_PAAS_SAAS, new Referencia('https://www.ambit-bst.com/blog/definici%C3%B3n-de-iaas-paas-y-saas-en-qu%C3%A9-se-diferencian', 'IaaS, PaaS, SaaS', NUBE_KEY, 'IaaS, PaaS, SaaS', '2023/12/30', '2025/04/02')],
    [Keys.NUBE_CAAS_DAAS_FAAS, new Referencia('https://aws.plainenglish.io/conquering-the-cloud-unveiling-saas-paas-caas-daas-iaas-and-faas-3789b0ad7018', 'CaaS, DaaS, FaaS', NUBE_KEY, 'CaaS, DaaS, FaaS', '2024/03/18')],
    [Keys.NUBE_12_FACTORES, new Referencia('https://12factor.net/es/', '12 factores para una aplicación SaaS', NUBE_KEY, '12 - factores', '2021/08/09', '2026/08/13')
        .addRelatedItems(Keys.CD_CI_CI_CD, Keys.SECURITY_ENVINROMENT_VARIABLES, Keys.CD_CI_HIDDEN_LAYERS, Keys.CD_CI_SIGTERM, Keys.TESTING_ADVANCED_ENVIRONMENT)
    ],
    [Keys.NUBE_MIGRATIONS, new Referencia('https://www.paradigmadigital.com/techbiz/mitos-lift-shift-mentiras-migraciones-cloud/', 'Migraciones hacia la nube y las 6R', NUBE_KEY, 'Migraciones', '2021/09/11', '2026/11/09')
        .addRelatedItems(Keys.CD_CI_DEPLOYMENT_PIPELINES, Keys.CD_CI_IAS_CODE)
        .addMoreReferences('https://en.paradigmadigital.com/dev/10-cloud-antipatterns/')
    ],
    [Keys.NUBE_CAP_TEOREMA, new Referencia('https://www.ionos.es/digitalguide/servidores/know-how/que-es-el-cap-theorem/', 'Coherencia, Disponibilidad y Tolerancia', NUBE_KEY, 'Teorema CAP', '2021/09/16')
        .addRelatedItems(Keys.PERSISTENCY_DBMS)
    ],
    [Keys.NUBE_DNS, new Referencia('https://www.ionos.es/digitalguide/servidores/know-how/que-es-el-servidor-dns-y-como-funciona/', 'DNS & BGP', NUBE_KEY, 'DNS & BGP', '2025/11/02', '2026/07/23')
        .addRelatedItems(Keys.HARDWARE_MODEL_OSI)
        .addMoreReferences('https://www.computerweekly.com/es/opinion/BGP-DNS-y-la-fragilidad-de-nuestros-sistemas-criticos')
    ],
    [Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, new Referencia('https://www.genbeta.com/desarrollo/las-8-falacias-de-la-computacion-distribuida', 'Falacias Sistemas Distribuidos', NUBE_KEY, 'Sistemas Distribuidos', '2024/10/06', '2026/07/23')
        .addRelatedItems(Keys.CD_CI_FAILOVER, Keys.APIS_LATENCY_THROUGHPUT_BANDWITH)
        .addMoreReferences('https://www.geeksforgeeks.org/system-design/fallacies-of-distributed-systems/')
    ],
    [Keys.NUBE_LOAD_BALANCING, new Referencia('https://aws.amazon.com/es/what-is/load-balancing/', 'Balancear la Carga', NUBE_KEY, 'Balanceador de carga', '2023/12/30', '2025/05/01')],
    [Keys.NUBE_LATENCY, new Referencia('https://blog.bytebytego.com/p/ep110-top-5-strategies-to-reduce#top-strategies-to-reduce-latency', 'Reducir la latencia', NUBE_KEY, 'Reducir la Latencia', '2024/05/12')],
    [Keys.NUBE_TWO_PHASE_COMMIT, new Referencia('https://hongilkwon.medium.com/when-to-use-two-phase-commit-in-distributed-transaction-f1296b8c23fd', 'Two Phase Commit', NUBE_KEY, 'Two Phase Commit', '2024/11/26')],
    [Keys.NUBE_DISPONIBILITY, new Referencia('https://www.computerweekly.com/es/consejo/Disponibilidad-de-cinco-nueves-Que-significa-realmente', 'Disponibilidad de 5 nueves', NUBE_KEY, 'Disponibilidad', '2024/11/26')
        .addRelatedItems(Keys.CD_CI_CI_CD)
    ],
    [Keys.NUBE_PACELC, new Referencia('https://www.designgurus.io/blog/system-design-interview-basics-cap-vs-pacelc', 'PAC, Else Latencia y Consistencia', NUBE_KEY, 'Teorema PACELC', '2024/12/15', '2025/11/15')
        .addRelatedItems(Keys.PERSISTENCY_ACID, Keys.PERSISTENCY_ADVANCED_BASE)
        .addMoreReferences('https://medium.com/javarevisited/pacelc-the-missing-piece-beyond-cap-8e086a53abda')
    ],
    [Keys.NUBE_NATIVE, new Referencia('https://www.oracle.com/cloud/cloud-native/what-is-cloud-native/', 'Evolución de la Nube', NUBE_KEY, 'Cloud Native', '2025/02/09')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_MONOLITOS, Keys.ESTRATEGIAS_DESARROLLO_SDLC, Keys.MICROSERVICES_ANALISIS)
        .addMoreReferences('https://bytebytego.com/guides/what-is-cloud-native/')
    ],
    [Keys.NUBE_CDN_RTT, new Referencia('https://www.cloudflare.com/es-es/learning/cdn/what-is-a-cdn/', 'CDN & RTT', NUBE_KEY, 'CDN & RTT', '2026/03/10')
        .addRelatedItems(Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, Keys.SECURITY_ATTACK_MODEL_OSI)
        .addMoreReferences('https://www.cloudflare.com/es-es/learning/cdn/glossary/round-trip-time-rtt/')
    ],
    [Keys.NUBE_PROVISIONING, new Referencia('https://spacelift.io/blog/cloud-provisioning', 'Provisionamiento', NUBE_KEY, 'Provisionamiento', '2026/03/24')
        .addRelatedItems(Keys.SECURITY_ZERO_TRUST, Keys.CONTENEDORES_CONTAINERS, Keys.CD_CI_DEV_OPS, Keys.CD_CI_IAS_CODE, Keys.ESTRATEGIAS_DESARROLLO_SDLC, Keys.CD_CI_CI_CD, Keys.CD_CI_DEPLOYMENT_PIPELINES)
    ]
]);

export const APIS_KEY = 'APIs';
export const APIS_REF = new Map<string, Referencia>([
    [Keys.APIS_API, new Referencia('https://aws.amazon.com/es/what-is/api/', '¿ Que es una API ?', APIS_KEY, '¿ Que es una API ?', '2024/06/01', '2025/05/25')
        .addRelatedItems(Keys.VERSIONAMIENTO_DOCUMENTATION, Keys.ARQUITECTURAS_IMPL_CLIENTE_SERVIDOR)
        .addMoreReferences('https://www.computerweekly.com/es/definicion/Interfaz-de-programacion-de-aplicaciones-API')
    ],
    [Keys.APIS_REST_FULL, new Referencia('https://www.enmilocalfunciona.io/servicios-web-restful-i-introduccion/', 'Rest & Restfull', APIS_KEY, 'Rest & RestFull', '2021/04/17', '2025/05/25')
        .addMoreReferences('https://aws.amazon.com/what-is/restful-api/')
    ],
    [Keys.APIS_MADURITY, new Referencia('https://restfulapi.net/richardson-maturity-model/', 'Nivel de madurez de una API', APIS_KEY, 'Nivel de Madurez', '2021/06/29')],
    [Keys.APIS_HTTP_CODES, new Referencia('https://developer.mozilla.org/es/docs/Web/HTTP/Status', 'Codigos Http', APIS_KEY, 'Codigos HTTP', '2021/12/12', '2026/09/28')],
    [Keys.APIS_HTTP_METHODS, new Referencia('https://newsletter.systemdesignclassroom.com/p/a-survival-kit-to-beat-apis-interview', 'Metodos HTTP', APIS_KEY, 'Metodos HTTP', '2026/09/28')
        .addRelatedItems(Keys.PERSISTENCY_CRUD, Keys.SECURITY_AUTHENTICATION_WAYS, Keys.VERSIONAMIENTO_VERSIONAMIENTO, Keys.PERSISTENCY_ADVANCED_UPSERT, Keys.BUILD_SINTAXIS_SEMANTICA)
        .addMoreReferences('https://escueladeprogramacion.net/blog/el-nuevo-metodo-http-query-rfc-10008-guia-de-implementacion')
    ],
    [Keys.APIS_HTTP_HEADERS, new Referencia('https://blog.postman.com/what-are-http-headers/', 'Headers HTTP', APIS_KEY, 'Headers HTTP', '2026/11/29')
        .addRelatedItems(Keys.SECURITY_AUTHENTICATION_WAYS, Keys.META_ESTRUCTURAS_SERIALIZATION_FORMATS, Keys.ARQUITECTURAS_IMPL_CLIENTE_SERVIDOR, Keys.SECURITY_ATTACK_CSP)
        .addMoreReferences('https://www.linkedin.com/posts/codingwithroby_your-api-headers-matter-more-than-you-think-share-7529880151745040384-qKW3/')
    ],
    [Keys.APIS_HATEOAS, new Referencia('https://www.adictosaltrabajo.com/2013/12/02/spring-hateoas/', 'HATEOAS', APIS_KEY, 'HATEOAS', '2022/11/04')],
    [Keys.APIS_STANDARS, new Referencia('https://medium.com/@trgoodwill/writing-api-design-standards-84cb7cbb3fd7', 'Standares API', APIS_KEY, 'Standares API', '2023/01/03')],
    [Keys.APIS_GATEWAY, new Referencia('https://nordicapis.com/whats-the-difference-between-an-api-gateway-and-a-load-balancer/', 'API Gateway', APIS_KEY, 'Api Gateway', '2023/02/05', '2026/09/30')
        .addRelatedItems(Keys.NUBE_LOAD_BALANCING, Keys.CONTENEDORES_KUBERNETES, Keys.SECURITY_ATTACK_FIREWALL)
        .addMoreReferences('https://www.linkedin.com/posts/keertitangudu_aws-kubernetes-eks-share-7509853029723111424-Rnr7/', 'https://kubernetes.io/docs/concepts/services-networking/ingress-controllers/')
    ],
    [Keys.APIS_ARQUITECTURAL_STYLES, new Referencia('https://www.linkedin.com/feed/update/urn:li:activity:7095365669969350656/', 'Estilos de Arquitectura API', APIS_KEY, 'Estilos de Arquitectura API', '2023/09/08', '2025/05/25')
        .addMoreReferences('https://www.linkedin.com/posts/sahnlam_the-evolving-landscape-of-api-protocols-activity-7327908459499134976-QxHK/')
    ],
    [Keys.APIS_URI, new Referencia('https://www.techtarget.com/whatis/definition/URI-Uniform-Resource-Identifier', 'Uniform Resource Identifier', APIS_KEY, 'URI & URL', '2023/11/03', '2026/12/07')
        .addMoreReferences(Keys.HARDWARE_PROTOCOLS, Keys.HARDWARE_MODEL_OSI)
        .addMoreReferences('https://www.linkedin.com/posts/what-happens-when-you-type-a-url-in-a-browser-share-7528837355206569984-UBMF/')
    ],
    [Keys.APIS_TESTING, new Referencia('https://blog.bytebytego.com/p/ep83-explaining-9-types-of-api-testing#%C2%A7explaining-types-of-api-testing', 'API Testing', APIS_KEY, 'Testing in APIs', '2023/11/13')],
    [Keys.APIS_IDEMPOTENCIA, new Referencia('https://restfulapi.net/idempotent-rest-apis/', 'APIs Idempotentes', APIS_KEY, 'APIs & Idempotencia', '2024/02/17', '2026/07/13')
        .addRelatedItems(Keys.MICROSERVICES_ADVANCED_IDEMPOTENCY_II)
        .addMoreReferences('https://temporal.io/blog/idempotency-and-durable-execution', 'https://www.linkedin.com/feed/update/urn:li:share:7499412582848544768/')
    ],
    [Keys.APIS_REST_VS_MESSAGING, new Referencia('https://solace.com/blog/experience-awesomeness-event-driven-microservices/', 'REST VS Messaging & Microservicios', APIS_KEY, 'REST VS Messaging', '2024/03/15')],
    [Keys.APIS_API_GOVERNANCE, new Referencia('https://swagger.io/resources/articles/best-practices-in-api-governance/', 'Gobernanza', APIS_KEY, 'Gobernanza', '2024/06/01')],
    [Keys.APIS_API_FIRST, new Referencia('https://www.postman.com/api-first/', 'API-First', APIS_KEY, 'API-First', '2024/09/13')
        .addRelatedItems(Keys.VERSIONAMIENTO_LICENSES_AND_DATA)
    ],
    [Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, new Referencia('https://www.kentik.com/kentipedia/latency-vs-throughput-vs-bandwidth/', 'Latencia, Rendimiento, Ancho de banda', APIS_KEY, 'Latencia & Rendimiento', '2025/03/29')
        .addRelatedItems(Keys.NUBE_LATENCY, Keys.SECURITY_ATTACK_MODEL_OSI)
    ],
    [Keys.APIS_RATE_LIMITING, new Referencia('https://blog.sagyamthapa.com.np/interactive-guide-to-rate-limiting', 'Rate Limiting', APIS_KEY, 'Rate Limiting', '2025/06/15', '2026/07/13')
        .addRelatedItems(Keys.SECURITY_ATTACK_MODEL_OSI, Keys.SYSTEM_DESIGN_CONCEPTS_I, Keys.OBSERVABILIDAD_COMMON_METRICS_I)
        .addMoreReferences('https://blog.axway.com/learning-center/apis/api-design/api-quota')
    ],
    [Keys.APIS_API_FIRST_VS_CODE_FIRST, new Referencia('https://www.enmilocalfunciona.io/servicios-web-restful-ii-api-first-vs-code-first/', 'API-First VS Code-First', APIS_KEY, 'API-First VS Code-First', '2025/06/16')
        .addRelatedItems(Keys.POO_DESIGN_BY_CONTRACT, Keys.TESTING_ADVANCED_APDEX)
        .addMoreReferences('https://swagger.io/blog/code-first-vs-design-first-api/')
    ],
    [Keys.APIS_SECURITY, new Referencia('https://levelup.gitconnected.com/api-security-explained-7-must-know-protections-06e63fb69e9b', 'API Security & Protections', APIS_KEY, 'API Protections', '2025/09/28')
        .addRelatedItems(Keys.SECURITY_AUTHENTICATION_WAYS, Keys.PERSISTENCY_INTERMEDIATE_ORM, Keys.SECURITY_ATTACK_FIREWALL, Keys.HARDWARE_RENDERING, Keys.NEURO_MARKETING_B2B_B2C)
    ],
    [Keys.APIS_EVOLUTION, new Referencia('https://philsturgeon.com/api-evolution-for-rest-http-apis/', 'Como Evolucionar una API', APIS_KEY, 'Evolución API', '2025/10/14')
        .addRelatedItems(Keys.TESTING_CONTRACT_TESTING, Keys.VERSIONAMIENTO_EVOLUTION_SCHEMA_AND_SCHEMA_REGISTRY, Keys.META_ESTRUCTURAS_DEPRECATION, Keys.VERSIONAMIENTO_BACKWARD_AND_BREAKING_CHANGES, Keys.VERSIONAMIENTO_VERSIONAMIENTO)
        .addMoreReferences('https://swagger.io/blog/api-strategy/best-practices-for-deprecating-apis/', 'https://apisyouwonthate.com/blog/json-schema-client-side-validation/', 'https://www.techtarget.com/searchapparchitecture/feature/5-stages-of-an-API-lifecycle-explained', 'https://hygraph.com/blog/evolution-of-apis')
    ],
    [Keys.APIS_ERRORS, new Referencia('https://blog.frankel.ch/problem-details-http-apis/', 'API Errors', APIS_KEY, 'API Errors', '2025/12/16')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_EXCEPTIONS, Keys.META_ESTRUCTURAS_DEPRECATION)
        .addMoreReferences('https://swagger.io/blog/problem-details-rfc9457-doing-api-errors-well/')
    ],
    [Keys.APIS_WEB_HOOK_VS_SOCKET_VS_SSE, new Referencia('https://cristiansuarez.dev/arquitectura/sse-vs-webhooks-vs-websockets/', 'Websocket vs Webhook vs SSE', APIS_KEY, 'SSE, Websocket, Webhook', '2026/01/10')
        .addRelatedItems(Keys.MICROSERVICES_EVENTS_VS_REQUEST_RESPONSE)
    ]
]);

export const ANALISIS_DATA_KEY = 'Analisis-datos';
export const ANALISIS_DATA_REF = new Map<string, Referencia>([
    [Keys.ANALISIS_DATA_WEB_SCRAPING, new Referencia('https://www.ionos.es/digitalguide/paginas-web/desarrollo-web/que-es-el-web-scraping/', 'Web Scrapping', ANALISIS_DATA_KEY, 'Web Scrapping', '2021/02/11', '2025/02/15')],
    [Keys.ANALISIS_DATA_MVP, new Referencia('https://www.inboundcycle.com/blog-de-inbound-marketing/que-es-mvp-o-producto-minimo-viable', 'Minimo Producto Viable', ANALISIS_DATA_KEY, 'MVP', '2021/07/06')],
    [Keys.ANALISIS_DATA_TURING_COMPLETE, new Referencia('https://www.bitstamp.net/learn/blockchain/what-is-turing-complete/', 'Turing Complete', ANALISIS_DATA_KEY, 'Turing Complete', '2021/09/01', '2025/02/15')
        .addRelatedItems(Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS)
    ],
    [Keys.ANALISIS_DATA_REVERSE_ENGINEERING, new Referencia('https://ingenierosasesores.com/actualidad/ingenieria-inversa-concepto-aplicaciones/', 'Ingenieria Inversa', ANALISIS_DATA_KEY, 'Ingenieria Inversa', '2021/09/26')],
    [Keys.ANALISIS_DATA_DSL, new Referencia('https://www.jetbrains.com/es-es/mps/concepts/domain-specific-languages/', 'Lenguaje de Dominio Especifico', ANALISIS_DATA_KEY, 'DSL', '2021/10/06')],
    [Keys.ANALISIS_DATA_DATA_ANALISIS_TYPES, new Referencia('https://cidei.net/4-tipos-de-analitica-de-datos-que-mejoran-tu-toma-de-decisiones/', 'Tipos de analitica', ANALISIS_DATA_KEY, 'Analitica de datos', '2022/09/26', '2024/06/23')],
    [Keys.ANALISIS_DATA_SYSTEMS_INFORMATION, new Referencia('https://concepto.de/sistema-de-informacion/', 'Sistemas de Información', ANALISIS_DATA_KEY, 'Información', '2022/03/24', '2024/06/23')],
    [Keys.ANALISIS_DATA_DATA_STORING, new Referencia('https://www.striim.com/blog/data-warehouse-vs-data-lake-vs-data-lakehouse-an-overview/', 'Analisis y almacenamiento de datos', ANALISIS_DATA_KEY, 'Almacenamiento de datos', '2023/08/22', '2025/10/16')
        .addMoreReferences('https://tdtapas.medium.com/battle-of-the-file-formats-parquet-delta-lake-iceberg-hudi-3ce21501b072')
    ],
    [Keys.ANALISIS_DATA_ETL_ELT, new Referencia('https://aws.amazon.com/es/compare/the-difference-between-etl-and-elt', 'ETL & ELT', ANALISIS_DATA_KEY, 'ETL & ELT', '2024/02/11', '2025/11/03')
        .addMoreReferences('https://blog.stackademic.com/elt-vs-etl-vs-reverse-etl-data-pipelines-49e5e08c6745')
    ],
    [Keys.ANALISIS_DATA_THEORY_OF_INFORMATION, new Referencia('https://www.ferrovial.com/es/stem/teoria-de-la-informacion/', 'Teoria de la información', ANALISIS_DATA_KEY, 'Teoria de la información', '2024/06/23')
        .addRelatedItems(Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION)
    ],
    [Keys.ANALISIS_DATA_CHANGE_DATA_CAPTURE, new Referencia('https://www.confluent.io/learn/change-data-capture/', 'Change Data Capture', ANALISIS_DATA_KEY, 'CDC', '2024/07/28')
        .addRelatedItems(Keys.PERSISTENCY_ADVANCED_WAL)
    ],
    [Keys.ANALISIS_DATA_PULLING_PUBLISHER, new Referencia('https://systemdesign.sacavix.com/patterns/pulling-publisher', 'Pulling Publisher', ANALISIS_DATA_KEY, 'Pulling Publisher', '2026/08/23')
        .addRelatedItems(Keys.MICROSERVICES_POLLING, Keys.PERSISTENCY_INTERMEDIATE_HARD_SOFT_DELETE, Keys.SYSTEM_DESIGN_RESILIENCE, Keys.PATRONES_ADVANCED_DISTRIBUTED_SYSTEMS)
        .addMoreReferences('https://systemdesign.sacavix.com/patterns/')
    ],
    [Keys.ANALISIS_DATA_GOLDEN_RECORD, new Referencia('https://www.stibosystems.com/blog/benefits-of-creating-golden-customer-records', 'Golden Record', ANALISIS_DATA_KEY, 'Golden Record', '2024/08/10', '2026/10/23')
        .addRelatedItems(Keys.EJECUCION_CACHE_EVICTION, Keys.ANALISIS_PROJECTIONS, Keys.ARQUITECTURAS_IMPL_MODULITHS, Keys.MALAS_PRACTICAS_OVER_ENGINEERING)
        .addMoreReferences('https://medium.com/but-it-works-on-my-machine/the-single-source-of-truth-ssot-principle-designing-consistent-data-flows-9cf7a8e0f876')
    ],
    [Keys.ANALISIS_DATA_BATCH_VS_STREAM, new Referencia('https://estuary.dev/batch-processing-vs-stream-processing/', 'Batch Vs Stream Processing', ANALISIS_DATA_KEY, 'Batch Vs Stream', '2024/08/31', '2025/09/27')
        .addRelatedItems(Keys.PATRONES_ADVANCED_MESSAGING, Keys.SYSTEM_DESIGN_QUEUES)
    ],
    [Keys.ANALISIS_DATA_STREAMING_VS_MESSAGING, new Referencia('https://medium.com/qest/messaging-vs-streaming-a-software-engineers-guide-8500d97f6f25', 'Streaming Vs Mensajes', ANALISIS_DATA_KEY, 'Streaming Vs Mensajes', '2025/11/06')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.VERSIONAMIENTO_EVOLUTION_SCHEMA_AND_SCHEMA_REGISTRY, Keys.PATRONES_ADVANCED_MESSAGING, Keys.MICROSERVICES_EVENTS_VS_REQUEST_RESPONSE, Keys.PATRONES_ADVANCED_FOR_INTEGRATION, Keys.MICROSERVICES_ADVANCED_PRODUCER_CONSUMER_PROBLEM, Keys.MICROSERVICES_ADVANCED_IDEMPOTENCY_I, Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM, Keys.SYSTEM_DESIGN_QUEUES, Keys.APIS_LATENCY_THROUGHPUT_BANDWITH)
        .addMoreReferences('https://quix.io/blog/apache-kafka-vs-rabbitmq-comparison', 'https://pathway.com/blog/kafka-vs-rabbit-mq-for-data-streaming/')
    ],
    [Keys.ANALISIS_DATA_OLAP_OLTP, new Referencia('https://aws.amazon.com/es/compare/the-difference-between-olap-and-oltp/', 'OLAP & OLTP', ANALISIS_DATA_KEY, 'OLAP & OLTP', '2024/09/15')],
    [Keys.ANALISIS_DATA_DEDUPLICATION, new Referencia('https://www.netapp.com/es/data-management/what-is-data-deduplication/', 'Deduplicación', ANALISIS_DATA_KEY, 'Deduplicación', '2024/11/24')],
    [Keys.ANALISIS_DATA_TGS, new Referencia('https://economipedia.com/definiciones/teoria-general-de-sistemas-tgs.html', 'Teoria General de Sistemas', ANALISIS_DATA_KEY, 'TGS', '2025/01/26')],
    [Keys.ANALISIS_DATA_ARQUITECTURE_PATTERNS, new Referencia('https://www.linkedin.com/posts/pooja-jain-898253106_data-engineering-bigdata-activity-7296475835677478912-F6tu/', 'Arquitecturas de Datos', ANALISIS_DATA_KEY, 'Arquitecturas de Datos', '2025/02/15', '2026/02/10')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.PERSISTENCY_NORMALIZATION)
        .addMoreReferences('https://www.linkedin.com/posts/mailenlujanolivadilosa_dataengineering-softwarearchitecture-datascience-activity-7426769342228262912-lE3m/')
    ],
    [Keys.ANALISIS_DATA_COLUMNS_VS_ROWS, new Referencia('https://www.tigerdata.com/learn/columnar-databases-vs-row-oriented-databases-which-to-choose', 'Columnas Vs Filas', ANALISIS_DATA_KEY, 'Columnas Vs Filas', '2025/10/16')
        .addRelatedItems(Keys.PERSISTENCY_INTERMEDIATE_SCHEMAS, Keys.PERSISTENCY_ACID, Keys.PERSISTENCY_CRUD, Keys.PERSISTENCY_ADVANCED_NO_SQL_TYPES)
    ],
    [Keys.ANALISIS_DATA_DESIGN_PATTERNS_I, new Referencia('https://aws.plainenglish.io/data-engineering-design-patterns-you-must-learn-in-2026-c25b7bd0b9a7', 'Data Engineering Design Patterns I', ANALISIS_DATA_KEY, 'Data Design Patterns I', '2026/02/15')
        .addRelatedItems(Keys.PERSISTENCY_CRUD, Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM, Keys.PERSISTENCY_ACID, Keys.COMPILACION_GRAFOS)
    ],
    [Keys.ANALISIS_DATA_DESIGN_PATTERNS_II, new Referencia('https://aws.plainenglish.io/data-engineering-design-patterns-you-must-learn-in-2026-c25b7bd0b9a7', 'Data Engineering Design Patterns II', ANALISIS_DATA_KEY, 'Data Design Patterns II', '2026/02/15')
        .addRelatedItems(Keys.MICROSERVICES_ADVANCED_DEAD_LETTER_QUEUE, Keys.ANALISIS_DELIVERY_GUARANTEE, Keys.PEOPLE_DIKW, Keys.VERSIONAMIENTO_EVOLUTION_SCHEMA_AND_SCHEMA_REGISTRY, Keys.PERSISTENCY_ADVANCED_PARTITIONING)
    ],
    [Keys.ANALISIS_DATA_P_VS_NP, new Referencia('https://www.bbva.com/es/p-versus-np-he-ahi-dilema/', 'P Vs NP', ANALISIS_DATA_KEY, 'P Vs NP', '2026/06/06')
        .addRelatedItems(Keys.ANALISIS_TIME_COMPLEXITY)
        .addMoreReferences('https://www.geeksforgeeks.org/dsa/types-of-complexity-classes-p-np-conp-np-hard-and-np-complete/')
    ],
    [Keys.ANALISIS_DATA_STADISTICS_PRINCIPLES, new Referencia('https://www.linkedin.com/feed/update/urn:li:activity:7231830479941898242/', 'Principios estadisticos', ANALISIS_DATA_KEY, 'Principios estadisticos', '2026/07/07')
        .addRelatedItems(Keys.OBSERVABILIDAD_CORRELATION_CAUSATION)
    ]
]);

export const PARADIGMAS_KEY = 'Paradigmas';
export const PARADIGMAS_REF = new Map<string, Referencia>([
    [Keys.PARADIGMAS_IMPERATIVO, new Referencia('https://www.ionos.es/digitalguide/paginas-web/desarrollo-web/paradigmas-de-programacion', 'Paradigmas Imperativo & Declarativo', PARADIGMAS_KEY, 'Imperativo & Declarativo', '2021/01/09', '2025/04/28')
        .addMoreReferences("https://www.ionos.es/digitalguide/paginas-web/desarrollo-web/programacion-declarativa/", "https://www.ionos.com/es-us/digitalguide/paginas-web/desarrollo-web/programacion-imperativa/")
    ],
    [Keys.PARADIGMAS_FUNCIONAL, new Referencia('https://codigofacilito.com/articulos/programacion-funcional', 'Paradigma funcional', PARADIGMAS_KEY, 'Funcional', '2021/01/09', '2026/07/17')
        .addRelatedItems(Keys.POO_INMUTABILITY, Keys.POO_COMPOSICION, Keys.META_ESTRUCTURAS_SCOPE, Keys.COMPILACION_DETERMINISTIC_NON_DETERMINISTIC, Keys.EJECUCION_RECURSIVIDAD)
        .addMoreReferences('https://www.geeksforgeeks.org/blogs/functional-programming-paradigm/')
    ],
    [Keys.PARADIGMAS_SCRIPTING, new Referencia('https://www.ionos.es/digitalguide/paginas-web/desarrollo-web/que-son-los-lenguajes-de-scripting/', 'Lenguajes de scripting', PARADIGMAS_KEY, 'Scripting', '2021/01/13')],
    [Keys.PARADIGMAS_REACTIVO, new Referencia('https://profile.es/blog/que-es-la-programacion-reactiva-una-introduccion/', 'Programación reactiva', PARADIGMAS_KEY, 'Reactiva', '2021/01/13', '2025/06/07')
        .addRelatedItems(Keys.ANALISIS_MANIFEST_REACTIVE, Keys.MALAS_PRACTICAS_CALLBACK_HELL)
    ],
    [Keys.PARADIGMAS_MARCADO, new Referencia('https://www.ticarte.com/contenido/que-son-los-lenguajes-de-marcas', 'Lenguajes de marcado', PARADIGMAS_KEY, 'De Marcado', '2021/01/14')
        .addMoreReferences('https://blog.educacionit.com/2018/12/26/diferencia-entre-lenguajes-de-scripting-lenguajes-de-marcado-y-lenguajes-de-programacion/')
    ],
    [Keys.PARADIGMAS_ASPECTOS, new Referencia('https://www.baeldung.com/spring-aop', 'Orientación a aspectos', PARADIGMAS_KEY, 'Aspectos', '2021/06/23', '2025/12/27')
        .addRelatedItems(Keys.BUILD_CALLS_AND_INVOCATION, Keys.BUILD_INSTRUMENTS)
        .addMoreReferences('https://docs.spring.io/spring-framework/reference/core/aop/introduction-defn.html')
    ],
    [Keys.PARADIGMAS_LOGICA, new Referencia('https://ferestrepoca.github.io/paradigmas-de-programacion/proglogica/logica_teoria/aplicaciones.html', 'Programación Logica', PARADIGMAS_KEY, 'Logica', '2021/01/09')],
    [Keys.PARADIGMAS_ESTRUCTURADA, new Referencia('https://webs.um.es/ldaniel/iscyp17-18/10-programacionEstructurada.html', 'Programación Estructurada', PARADIGMAS_KEY, 'Estructurada', '2021/01/09', '2025/04/28')
        .addMoreReferences('https://informatica.uv.es/iiguia/AED/oldwww/2004_05/AED.Tema.04.pdf')
    ],
    [Keys.PARADIGMAS_PARADIGMA_DATOS, new Referencia('https://blog.klipse.tech/dop/2022/06/22/principles-of-dop.html', 'Programación Orientada a Datos', PARADIGMAS_KEY, 'Datos', '2024/02/29')]
]);

export const PATRONES_KEY = 'Patrones';
export const PATRONES_REF = new Map<string, Referencia>([
    [Keys.PATRONES_DEFINITION, new Referencia('http://www.ecured.cu/Patrones_de_dise%C3%B1o_y_arquitectura', '¿ Que son los patrones ?', PATRONES_KEY, 'Definición', '2026/04/12')],
    [Keys.PATRONES_GOF, new Referencia('https://cleformacion.com/patrones-gof-fecha-de-publicacion/', 'Gang of Four (GoF)', PATRONES_KEY, 'GOF', '2021/01/09', '2024/05/25')],
    [Keys.PATRONES_DECISION_TREE, new Referencia('https://medium.com/womenintechnology/stop-memorizing-design-patterns-use-this-decision-tree-instead-e84f22fca9fa', 'Como escoger un Patron', PATRONES_KEY, 'Como escoger un Patron', '2026/05/03')
        .addRelatedItems(Keys.CALIDAD_IF_ELSE)
    ],
    [Keys.PATRONES_DESGLOSE_GOF, new Referencia('https://refactoring.guru/es/design-patterns/catalog', 'Definiciones de los GoF', PATRONES_KEY, 'Desglose GOF', '2021/01/10', '2026/05/03')],
    [Keys.PATRONES_GRASP, new Referencia('https://www.adictosaltrabajo.com/2003/12/22/grasp/', 'Asignación de responsabilidades', PATRONES_KEY, 'GRASP', '2021/01/09')],
    [Keys.PATRONES_DESGLOSE_GRASP, new Referencia('https://www.codescouts.academy/blog/grasp/', 'Patrones GRASP', PATRONES_KEY, 'Desglose Grasp', '2021/05/17', '2024/12/15')],
    [Keys.PATRONES_ANTI_PATTERNS, new Referencia('https://sg.com.mx/revista/11/anti-patrones-la-mejor-forma-hacer-un-pesimo-sistema-software', 'Antipatrones, Desarrollo', PATRONES_KEY, 'Anti Patrones, Desarrollo', '2021/01/09', '2026/06/28')
        .addRelatedItems(Keys.MALAS_PRACTICAS_OVER_ENGINEERING, Keys.CONOCIMIENTOS_EMPIRICOS_CODE_MAINTAINER)
        .addMoreReferences('https://medium.com/skillstuff/9-coding-habits-i-learned-from-senior-engineers-eaff0937e100')
    ],
    [Keys.PATRONES_TYPES, new Referencia('https://www.javiergarzas.com/2014/08/tipos-patrones-software.html', 'Tipos de patrones', PATRONES_KEY, 'Tipos de Patrones', '2022/02/17')],
    [Keys.PATRONES_ANTI_PATRONES_PM, new Referencia('https://sourcemaking.com/antipatterns', 'Antipatrones, Product Management', PATRONES_KEY, 'Anti Patrones, PM', '2023/07/30')],
    [Keys.PATRONES_ENRICHED_MODEL, new Referencia('https://memobackend.com.ar/2024-06-11-modelos-anemicos-enriquecidos/', 'Modelo Enriquecido', PATRONES_KEY, 'Modelo Enriquecido', '2024/12/15', '2026/04/12')
        .addRelatedItems(Keys.MALAS_PRACTICAS_ANEMIC_DOMAIN, Keys.ESTRATEGIAS_DESARROLLO_DDD, Keys.POO_INMUTABILITY, Keys.POO_POO, Keys.PRINCIPIOS_TELL_DONT_ASK)
    ],
    [Keys.PATRONES_DTO_MODEL_ENTITY, new Referencia('https://stackoverflow.com/questions/72025894/list-differences-dto-vo-entity-domain-model', 'DTO vs Model vs Entity', PATRONES_KEY, 'DTO vs Model vs Entity', '2026/06/27')
        .addRelatedItems(Keys.META_ESTRUCTURAS_VALUE_OBJECTS, Keys.ANALISIS_MODEL_DOMAIN, Keys.PATRONES_ADVANCED_PERSISTENCE_PATTERNS)
        .addMoreReferences('https://dev.to/aznaxdev/entity-vs-dto-vs-model-stop-using-these-terms-interchangeably-bej')
    ],
    [Keys.PATRONES_CRITERIA, new Referencia('https://medium.com/@zerodata.aolink/desafiando-la-complejidad-c%C3%B3mo-el-patr%C3%B3n-criteria-resuelve-la-explosi%C3%B3n-de-m%C3%A9todos-de-nuestro-60ece5829f89', 'Patron Criteria', PATRONES_KEY, 'Patron Criteria', '2025/03/22')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_HEXAGONAL, Keys.PRINCIPIOS_SOLID)
    ],
    [Keys.PATRONES_STATE, new Referencia('https://maxim-gorin.medium.com/stop-writing-if-else-trees-use-the-state-pattern-instead-1fe9ff39a39c', 'Patron State', PATRONES_KEY, 'Patron State', '2025/04/20')
        .addRelatedItems(Keys.CALIDAD_IF_ELSE, Keys.POO_POLIMORFISMO, Keys.PRINCIPIOS_SOLID, Keys.POO_ENUMS, Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS)
    ],
    [Keys.PATRONES_CHAIN_OF_RESPONSABILITY, new Referencia('https://refactoring.guru/design-patterns/chain-of-responsibility', 'Cadena de responsabilidad', PATRONES_KEY, 'Cadena', '2026/06/28')
        .addRelatedItems(Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS)
        .addMoreReferences('https://medium.com/javarevisited/what-is-the-chain-of-responsibility-design-pattern-and-how-to-use-it-3987cc35218f')
    ],
    [Keys.PATRONES_ANTI_PATRONES_CONCURRENCY, new Referencia('https://medium.com/@gaddamnaveen192/java-concurrency-anti-patterns-that-break-interviews-2090ec3ca2e4', 'Antipatrones, concurrencia', PATRONES_KEY, 'Concurrencia', '2026/04/12')
        .addRelatedItems(Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM, Keys.EJECUCION_DEAD_LOCKS, Keys.FRAMEWORKS_SPRING_ANNOTATIONS, Keys.SYSTEM_DESIGN_CONTENTION)
        .addMoreReferences('https://mikemybytes.com/2024/02/28/curiosities-of-java-virtual-threads-pinning-with-synchronized/', 'https://jenkov.com/tutorials/java-concurrency/concurrency-models.html')
    ]
]);

export const PATRONES_ADVANCED_KEY = 'Patrones-avanzado';
export const PATRONES_ADVANCED_REF = new Map<string, Referencia>([
    [Keys.PATRONES_ADVANCED_PERSISTENCE_PATTERNS, new Referencia('https://www.infoq.com/articles/architecting-java-persistence-patterns-and-strategies/', 'Persistencia & manejo de datos', PATRONES_ADVANCED_KEY, 'Persistencia & Datos', '2024/05/26', '2024/05/26')
        .addRelatedItems(Keys.POO_POO, Keys.POO_INMUTABILITY, Keys.PARADIGMAS_PARADIGMA_DATOS)
    ],
    [Keys.PATRONES_ADVANCED_SAGA, new Referencia('https://docs.aws.amazon.com/es_es/prescriptive-guidance/latest/cloud-design-patterns/saga.html', 'Patron Saga', PATRONES_ADVANCED_KEY, 'Patron Saga', '2021/08/15', '2025/03/14')
        .addRelatedItems(Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE, Keys.APIS_IDEMPOTENCIA)
    ],
    [Keys.PATRONES_ADVANCED_CQRS, new Referencia('https://learn.microsoft.com/es-mx/azure/architecture/patterns/cqrs', 'Patron CQRS', PATRONES_ADVANCED_KEY, 'Patron CQRS', '2021/09/11', '2024/10/18')],
    [Keys.PATRONES_ADVANCED_UNDO_REDO, new Referencia('https://medium.com/dottech/implementando-undo-redo-con-ngrx-o-redux-f8ef5de535ef', 'Patron Undo-Redo', PATRONES_ADVANCED_KEY, 'Patron undo-redo', '2021/11/04', '2025/04/02')],
    [Keys.PATRONES_ADVANCED_STRANGLER_FIG, new Referencia('https://martinfowler.com/bliki/StranglerFigApplication.html', 'StranglerFig App', PATRONES_ADVANCED_KEY, 'StranglerFig App', '2023/02/12', '2024/09/22')
        .addRelatedItems(Keys.LEYES_CONWAY)
    ],
    [Keys.PATRONES_ADVANCED_CLOUD_DESIGN_PATTERNS, new Referencia('https://learn.microsoft.com/es-mx/azure/architecture/patterns/', 'Patrones Para la Nube', PATRONES_ADVANCED_KEY, 'Patrones Nube', '2024/06/02')
        .addRelatedItems(Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.PERSISTENCY_ADVANCED_CONSISTENCY)
    ],
    [Keys.PATRONES_ADVANCED_OUTBOX, new Referencia('https://www.baeldung.com/cs/outbox-pattern-microservices', 'Patron Outbox', PATRONES_ADVANCED_KEY, 'Patron Outbox', '2025/01/12')
        .addRelatedItems(Keys.PERSISTENCY_ADVANCED_CONSISTENCY_EVENTUAL, Keys.APIS_REST_VS_MESSAGING)
    ],
    [Keys.PATRONES_ADVANCED_INBOX, new Referencia('https://medium.com/hprog99/overcoming-message-delivery-challenges-in-distributed-systems-a-comprehensive-look-at-outbox-and-a669e5f21898', 'Patron Inbox', PATRONES_ADVANCED_KEY, 'Patron Inbox', '2025/03/18')
        .addRelatedItems(Keys.APIS_IDEMPOTENCIA)
    ],
    [Keys.PATRONES_ADVANCED_UNIT_OF_WORK, new Referencia('https://java-design-patterns.com/patterns/unit-of-work/', 'Unit of Work', PATRONES_ADVANCED_KEY, 'Unit of Work', '2025/03/09')
        .addRelatedItems(Keys.PERSISTENCY_ACID, Keys.PERSISTENCY_INTERMEDIATE_ORM, Keys.ESTRATEGIAS_DESARROLLO_DDD)
    ],
    [Keys.PATRONES_ADVANCED_DISTRIBUTED_SYSTEMS, new Referencia('https://medium.com/@maheshsaini.sec/10-must-know-distributed-system-patterns-ab98c594806a', 'Patrones para Sistemas Distribuidos', PATRONES_ADVANCED_KEY, 'Sistemas Distribuidos', '2025/04/02')
        .addRelatedItems(Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.MICROSERVICES_FUNDAMENTALS, Keys.CONTENEDORES_KUBERNETES, Keys.CD_CI_CELL_BASED_ARQUITECTURE, Keys.GIT_STRUCTURE_AND_CONCEPTS, Keys.MICROSERVICES_ADVANCED_PRODUCER_CONSUMER_PROBLEM)
        .addMoreReferences('https://www.geeksforgeeks.org/system-design/distributed-system-patterns/')
    ],
    [Keys.PATRONES_ADVANCED_FOR_INTEGRATION, new Referencia('https://docs.oracle.com/cd/E17904_01/doc.1111/e17363/chapter05.htm#FPCON244', 'Patrones para Integraciones', PATRONES_ADVANCED_KEY, 'Integraciones', '2025/05/07')
        .addRelatedItems(Keys.APIS_REST_VS_MESSAGING, Keys.EJECUCION_BLOCKING_AND_NO_BLOCKING, Keys.ESTRATEGIAS_DESARROLLO_BFF, Keys.SYSTEM_DESIGN_QUEUES)
        .addMoreReferences('https://medium.com/mandiri-engineering/fire-and-forget-e59b745c9f97', 'https://gravitar.biz/bi/tipos-tratamiento-datos/')
    ],
    [Keys.PATRONES_ADVANCED_RESILIENCIA, new Referencia('https://www.paradigmadigital.com/dev/4-patrones-resiliencia-fundamentales/', 'Patrones & Resiliencia', PATRONES_ADVANCED_KEY, 'Patrones & Resiliencia', '2025/08/14')
        .addRelatedItems(Keys.CD_CI_FAILOVER, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.MICROSERVICES_ANALISIS, Keys.LEYES_MURPHY, Keys.APIS_IDEMPOTENCIA)
        .addMoreReferences('https://aws.amazon.com/es/blogs/aws-spanish/entender-los-patrones-de-resiliencia-y-las-consideraciones-claves-para-arquitecturar-eficientemente-en-la-nube/')
    ],
    [Keys.PATRONES_ADVANCED_MESSAGING, new Referencia('https://yasir.com.pk/blog/system-design/messaging/messaging-patterns-for-scalable-systems', 'Patrones Para Mensajeria', PATRONES_ADVANCED_KEY, 'Patrones & Mensajeria', '2025/09/15')
        .addRelatedItems(Keys.SYSTEM_DESIGN_QUEUES, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.MICROSERVICES_ADVANCED_DEAD_LETTER_QUEUE, Keys.MICROSERVICES_EVENTS_VS_REQUEST_RESPONSE, Keys.ANALISIS_DELIVERY_GUARANTEE, Keys.HARDWARE_ROUTING_MESSAGES, Keys.PERSISTENCY_ADVANCED_CONSISTENCY_EVENTUAL)
        .addMoreReferences('https://java-design-patterns.com/patterns/fanout-fanin/')
    ],
    [Keys.PATRONES_ADVANCED_DOUBLE_CHECKING, new Referencia('https://sergeylappo.github.io/posts/double-checked-locking/', 'Double checked locking', PATRONES_ADVANCED_KEY, 'Double Checked Locking', '2026/04/13')
        .addRelatedItems(Keys.EJECUCION_OBJECT_CREATION)
    ],
    [Keys.PATRONES_ADVANCED_CONSUME_TRANSFORM_PRODUCE, new Referencia('https://ibm-cloud-architecture.github.io/refarch-kc/implementation/consume-transform-produce/', 'Consume-Transform-Produce', PATRONES_ADVANCED_KEY, 'CTP Loop Pattern', '2026/08/22')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.MICROSERVICES_EVENTS_VS_REQUEST_RESPONSE, Keys.MICROSERVICES_ADVANCED_IDEMPOTENCY_I, Keys.MICROSERVICES_ADVANCED_DEAD_LETTER_QUEUE)
    ]
]);

export const PEOPLE_KEY = 'Personas';
export const PEOPLE_REF = new Map<string, Referencia>([
    [Keys.PEOPLE_PEOPLE_PROCESS_TECNOLOGY, new Referencia('https://blog.invgate.com/es/procesos-personas-y-tecnologia', 'Personas-Procesos-Tecnologia', PEOPLE_KEY, 'Personas y Procesos', '2021/07/05', '2025/06/01')
        .addMoreReferences('https://www.heflo.com/es/blog/personas-procesos-tecnologia')
    ],
    [Keys.PEOPLE_SERVICE_MANAGEMENT, new Referencia('https://www.ambit-bst.com/blog/itsm.-todo-lo-que-debes-saber-sobre-la-gesti%C3%B3n-de-servicios-it', 'Gestión de servicios tecnologicos', PEOPLE_KEY, 'Gestión de servicios', '2021/07/05')],
    [Keys.PEOPLE_ASSET_MANAGEMENT, new Referencia('https://freshservice.com/latam/it-asset-management-software/', 'Gestión de activos', PEOPLE_KEY, 'Gestión de activos', '2021/07/05')],
    [Keys.PEOPLE_CUSTOMER_LOYALTY, new Referencia('https://elviajedelcliente.com/fidelizacion-de-clientes/', 'Fidelización de los clientes', PEOPLE_KEY, 'Fidelizacion', '2021/07/06')],
    [Keys.PEOPLE_DIKW, new Referencia('https://programmerclick.com/article/46021807934/', 'Datos-Información-Conocimiento-Sabiduría', PEOPLE_KEY, 'Modelo DIKW', '2022/02/07')],
    [Keys.PEOPLE_GESTION_EXPECTATIVAS, new Referencia('https://brainsandbeards.com/blog/expectation-management', 'Gestion de expectativas', PEOPLE_KEY, 'Gestion de expectativas', '2022/02/14', '2026/06/27')],
    [Keys.PEOPLE_CAPA_8, new Referencia('https://www.merca20.com/que-es-un-error-de-capa-8-y-como-evitas-que-arruine-tu-marketing/', 'Capa 8', PEOPLE_KEY, 'Error en capa 8', '2022/04/17', '2025/04/23')
        .addRelatedItems(Keys.HARDWARE_MODEL_OSI)
    ],
    [Keys.PEOPLE_NO_NEWS_GOOD_NEWS, new Referencia('https://blog.carreralinux.com.ar/2020/05/si-no-hay-noticias-son-buenas-noticias-no-news-good-news/', 'Sin noticias, Son buenas noticias', PEOPLE_KEY, 'No News Good News', '2022/05/19', '2025/02/02')],
    [Keys.PEOPLE_HACKER_TYPES, new Referencia('https://www.freecodecamp.org/news/white-hat-black-hat-red-hat-hackers/', 'Tipos de Hackers (sombreros)', PEOPLE_KEY, 'Tipos de Hackers', '2022/09/18')],
    [Keys.PEOPLE_SINDROMES_LABORALES, new Referencia('https://www.sage.com/es-es/blog/burnout-procusto-y-otros-14-sindromes-tipicos-del-mundo-empresarial/#gate-263a5c00-99e4-4e71-8421-469deda8e674', 'Sindromes laborales', PEOPLE_KEY, 'Sindromes Laborales', '2023/06/26')],
    [Keys.PEOPLE_ICEBERG_IGNORANCE, new Referencia('https://prevencontrol.com/prevenblog/y-tu-cuanto-sabes-acerca-de-lo-que-ocurre-en-tu-organizacion/', 'Iceberg de la Ignorancia', PEOPLE_KEY, 'Iceberg de la Ignorancia', '2023/08/04')],
    [Keys.PEOPLE_LANGUAGE_UBICUOS, new Referencia('https://hackernoon.com/ubiquitous-language-a-key-to-success-in-professional-environments/', 'Lenguaje Ubicuo', PEOPLE_KEY, 'Lenguaje Ubicuo', '2023/09/03')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_DDD)
    ],
    [Keys.PEOPLE_HIPPO_EFFECT, new Referencia('https://www.forbes.com/sites/bernardmarr/2017/10/26/data-driven-decision-making-beware-of-the-hippo-effect/', 'Efecto HIPPO', PEOPLE_KEY, 'Efecto H.I.P.P.O', '2023/11/06')],
    [Keys.PEOPLE_BURNOUT, new Referencia('https://chubernetes.com/navigating-tech-industry-burnout-03c015337ba0', 'Sindrome de Burnout', PEOPLE_KEY, 'Burnout', '2024/04/21')],
    [Keys.PEOPLE_ONA, new Referencia('https://www.linkedin.com/posts/jgarzas_an%C3%A1lisis-de-redes-organizacionales-ona-activity-7185677261528842240-EQvR/', 'Analisis de Redes Organizacionales', PEOPLE_KEY, 'ONA', '2024/04/22', '2025/03/17')
        .addRelatedItems(Keys.LEYES_CONWAY)
    ],
    [Keys.PEOPLE_PROCESS_BLOAT, new Referencia('https://ardalis.com/process-bloat-silent-killer-developer-productivity/', 'Hinchazon de procesos', PEOPLE_KEY, 'Process Bloat', '2024/06/01')
        .addRelatedItems(Keys.LEYES_LEHMAN, Keys.METODOLOGIAS_LEAN, Keys.METODOLOGIAS_AGILES)
    ],
    [Keys.PEOPLE_TRIANGLES_SUCCESS, new Referencia('https://www.entrepreneur.com/growing-a-business/the-triangles-of-success-are-more-than-a-good-laugh/279979', 'Triangulos del exito', PEOPLE_KEY, 'Triangulos del exito', '2024/11/21')],
    [Keys.PEOPLE_SOMBREROS_PENSAMIENTO, new Referencia('https://xn--designthinkingespaa-d4b.com/seis-sombreros-para-pensar', 'Sombreros para Pensar', PEOPLE_KEY, 'Sombreros para Pensar', '2024/12/25')],
    [Keys.PEOPLE_PRODUCT_CHALLENGES, new Referencia('https://itamargilad.com/product-challenges/', 'Desafios al construir un producto', PEOPLE_KEY, 'Producto', '2025/05/31')
        .addRelatedItems(Keys.METODOLOGIAS_LEAN, Keys.REQUISITOS_KPI_OKR)
    ],
    [Keys.PEOPLE_POST_MORTEM, new Referencia('https://www.freecodecamp.org/news/what-is-a-software-post-mortem/', 'Post mortem', PEOPLE_KEY, 'Post mortem', '2025/12/06')
        .addRelatedItems(Keys.CD_CI_FAILOVER, Keys.OBSERVABILIDAD_MONITORING_AND_ALERTS)
        .addMoreReferences('https://github.com/danluu/post-mortems')
    ],
    [Keys.PEOPLE_TECNOLOGY_PROJECTS, new Referencia('https://jorgeocampos.blog/2024/09/02/tipos-de-implementaciones-greenfield-brownfield/', 'greenfield VS brownfield', PEOPLE_KEY, 'greenfield VS brownfield', '2026/07/30')
        .addRelatedItems(Keys.ANALISIS_DECLINE_DESIGN, Keys.CONOCIMIENTOS_PSICOLOGICOS_SESGOS_COGNITIVOS, Keys.NUBE_MIGRATIONS, Keys.PERSISTENCY_ADVANCED_MIGRATIONS)
    ]
]);

export const POO_KEY = 'POO';
export const POO_REF = new Map<string, Referencia>([
    [Keys.POO_POO, new Referencia('https://desarrolloweb.com/articulos/499.php', 'Programación Orientada a Objetos', POO_KEY, 'POO', '2021/01/09')],
    [Keys.POO_PILARES, new Referencia('https://www.campusmvp.es/recursos/post/los-conceptos-fundamentales-sobre-programacion-orientada-objetos-explicados-de-manera-simple.aspx', 'Pilares de POO', POO_KEY, 'Pilares POO', '2021/01/09', '2025/12/21')
        .addMoreReferences('https://blog.stackademic.com/every-java-developer-claims-to-know-oop-these-6-secrets-prove-who-actually-does-ef0b64ef2166')
    ],
    [Keys.POO_COMPOSICION, new Referencia('https://www.seas.es/blog/informatica/agregacion-vs-composicion-en-diagramas-de-clases-uml/', 'Agregación & Composición', POO_KEY, 'Relaciones', '2021/04/25')],
    [Keys.POO_STATIC, new Referencia('https://desarrolloweb.com/articulos/metodos-atributos-static-poo.html', 'palabra reservada static', POO_KEY, 'Static en POO', '2021/01/09')],
    [Keys.POO_DESIGN_COUPLING, new Referencia('https://jummp.wordpress.com/2010/06/26/acoplamiento-aferente-acoplamiento-eferente-inestabilidad-y-abstraccion-i/', 'Tipos de acoplamiento', POO_KEY, 'Acoplamiento', '2021/05/13', '2026/03/08')
        .addRelatedItems(Keys.ANALISIS_COHESERS_DECOUPLERS, Keys.SYSTEM_THINKING_II)
        .addMoreReferences('https://jummp.wordpress.com/2010/06/27/acoplamiento-aferente-acoplamiento-eferente-inestabilidad-y-abstraccion-ii/', 'https://jummp.wordpress.com/2010/09/19/desarrollo-de-software-la-cohesion/')
    ],
    [Keys.POO_DESIGN_BY_CONTRACT, new Referencia('https://dosideas.com/wiki/Dise%C3%B1o_Por_Contrato', 'Diseño por Contratos', POO_KEY, 'Contratos I', '2021/05/13', '2025/01/08')],
    [Keys.POO_DESIGN_BY_CONTRACT_PARTS, new Referencia('https://opendatascience.com/dissecting-the-software-designing-approach-of-design-by-contract/', 'Pre/Post condiciones, Invariantes', POO_KEY, 'Contratos II', '2025/01/08')
        .addRelatedItems(Keys.PRINCIPIOS_SOLID)
    ],
    [Keys.POO_DESCOMPOSITION, new Referencia('http://miguedt.blogspot.com/2013/01/descomposicion-funcional.html', 'Descomposición', POO_KEY, 'Descomposición', '2021/05/23')],
    [Keys.POO_HERENCIA, new Referencia('https://www.ecured.cu/Herencia_(Inform%C3%A1tica)', 'Herencia', POO_KEY, 'Herencia', '2021/01/09', '2024/12/10')],
    [Keys.POO_INTERFACES, new Referencia('https://blog.stackademic.com/why-your-java-interfaces-are-just-fancy-comments-6cd86e97c382', 'Cuando usar Interfaces', POO_KEY, 'Interfaces', '2025/09/20')
        .addRelatedItems(Keys.ANALISIS_COMPORTAMIENTO, Keys.PRINCIPIOS_SOC, Keys.PRINCIPIOS_SOLID, Keys.FRAMEWORKS_IOD_SPRING, Keys.BUILD_SDK_VS_API, Keys.BUENAS_PRACTICAS_INDIRECTION, Keys.CALIDAD_CODING_PRINCIPLES, Keys.ARQUITECTURAS_IMPL_HEXAGONAL)
        .addMoreReferences('https://www.baeldung.com/cs/program-to-interface', 'https://stackoverflow.com/questions/639592/why-are-interfaces-preferred-to-abstract-classes')
    ],
    [Keys.POO_POLIMORFISMO, new Referencia('https://ifgeekthen.nttdata.com/es/polimorfismo-en-java-programaci%C3%B3n-orientada-objetos', 'Polimorfismo & Sobrecarga', POO_KEY, 'Polimorfismo/Sobrecarga', '2021/06/06', '2025/03/19')
        .addRelatedItems(Keys.COMPILACION_COMPILACION, Keys.META_CARACTERISTICAS_GENERICS, Keys.PRINCIPIOS_SOLID)
    ],
    [Keys.POO_HERENCIA_COMPOSICION, new Referencia('https://devexperto.com/herencia-vs-composicion/', 'Herencia VS Composición', POO_KEY, 'Herencia VS Composición', '2021/06/06', '2025/03/20')],
    [Keys.POO_ENLACES, new Referencia('https://www.geeksforgeeks.org/static-vs-dynamic-binding-in-java/', 'Enlace estatico & dinamico', POO_KEY, 'Enlaces', '2021/05/23', '2024/10/27')],
    [Keys.POO_COUPLING_COMPONENTS, new Referencia('https://mg-laboratory.tistory.com/189', 'Acoplamiento de componentes', POO_KEY, 'SDP, ADP, SAP', '2022/02/25')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_DESCOMPOSICION_MODULAR)
    ],
    [Keys.POO_BEGINING, new Referencia('https://medium.com/javascript-scene/the-forgotten-history-of-oop-88d71b9b2d9f', 'Nacimiento de POO', POO_KEY, 'Inicios de POO', '2022/07/04')],
    [Keys.POO_INMUTABILITY, new Referencia('https://www.campusmvp.es/recursos/post/programacion-funcional-inmutabilidad-y-funciones-puras.aspx', 'Inmutabilidad', POO_KEY, 'Inmutabilidad', '2022/09/11')],
    [Keys.POO_TYPES_POLIMORFISMO, new Referencia('https://medium.com/lenguajes-y-dialectos-en-programaci%C3%B3n/polimorfismo-y-paradigmas-tipos-y-ejemplos-ca6a56093a66', 'Tipos de Polimorfismo', POO_KEY, 'Tipos de Polimorfismo', '2022/10/12')],
    [Keys.POO_FACTORY_METODS, new Referencia('https://www.baeldung.com/java-constructors-vs-static-factory-methods', 'Factory Methods', POO_KEY, 'Factory Methods', '2022/11/07')],
    [Keys.POO_INTERFACES_OVER_INHERITANCE, new Referencia('https://www.infoworld.com/article/2073649/why-extends-is-evil.html', 'Interfaces VS Herencia', POO_KEY, 'Interfaces VS Herencia', '2023/03/13')],
    [Keys.POO_ENUMS, new Referencia('https://jarroba.com/enum-enumerados-en-java-con-ejemplos/', 'Enumeraciones', POO_KEY, 'Enumeraciones', '2024/04/06', '2025/12/07')
        .addRelatedItems(Keys.META_ESTRUCTURAS_VALUE_OBJECTS, Keys.ESTRATEGIAS_DESARROLLO_DDD)
        .addMoreReferences('https://blog.stackademic.com/stop-using-static-final-constants-java-enums-exist-for-a-reason-most-devs-learn-this-too-late-4cc346e93d8e')
    ],
    [Keys.POO_COUPLING_AND_COHESION, new Referencia('https://ducmanhphan.github.io/2019-03-23-Coupling-and-Cohension-in-OOP/', 'Acoplamiento & Cohesion', POO_KEY, 'Acoplamiento & Cohesion', '2024/10/27', '2024/10/28')],
    [Keys.POO_CALISTHENICS, new Referencia('https://keyvanakbary.com/object-calisthenics-mejora-tu-diseno-orientado-a-objetos/', 'Calistenia de Objetos', POO_KEY, 'Calistenia de Objetos', '2025/09/02')
        .addRelatedItems(Keys.CALIDAD_IF_ELSE, Keys.BUENAS_PRACTICAS_DEMETER, Keys.PRINCIPIOS_SOLID, Keys.BUENAS_PRACTICAS_COMPLEJIDAD, Keys.META_ESTRUCTURAS_VALUE_OBJECTS)
    ],
    [Keys.POO_ABSTRACTIONS, new Referencia('https://itnext.io/abstractions-done-right-discussing-when-it-is-worth-or-not-d75a32724f34', 'Abstracciones', POO_KEY, 'Abstracciones', '2025/06/22')
        .addRelatedItems(Keys.MALAS_PRACTICAS_OVER_ENGINEERING, Keys.PRINCIPIOS_SOLID, Keys.FRAMEWORKS_IOD, Keys.TESTING_MOCKS, Keys.META_ESTRUCTURAS_VERTICAL_AND_HORIZONTAL, Keys.ESTRATEGIAS_DESARROLLO_DDD)
    ]
]);

export const TESTING_KEY = 'Testing';
export const TESTING_REF = new Map<string, Referencia>([
    [Keys.TESTING_PRINCIPLES, new Referencia('https://www.hiberus.com/crecemos-contigo/siete-principios-que-deben-guiar-el-testing-de-software-segun-istqb/', 'Principios de testing (ISTQB)', TESTING_KEY, 'Principios de testing', '2021/02/21', '2025/04/05')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_SDLC, Keys.CALIDAD_ANALYST_QA)
    ],
    [Keys.TESTING_MANIFIESTO, new Referencia('https://www.adictosaltrabajo.com/2019/12/18/testing-en-un-mundo-agile/', 'Testing manifiesto', TESTING_KEY, 'Testing manifiesto', '2021/02/21', '2025/08/19')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_SDLC)
    ],
    [Keys.TESTING_TYPES, new Referencia('https://www.certus.edu.pe/blog/pruebas-de-software-importancia/', 'Tipos de pruebas', TESTING_KEY, 'Tipos', '2021/02/21', '2024/07/11')],
    [Keys.TESTING_BENEFICIOS, new Referencia('https://platzi.com/blog/testing-ventajas-formas-de-realizar-pruebas/', 'Beneficios del testing', TESTING_KEY, 'Beneficios', '2021/02/21')],
    [Keys.TESTING_NAMING, new Referencia('https://www.petrikainulainen.net/programming/testing/writing-clean-tests-naming-matters/', 'Nombramiento de los componentes', TESTING_KEY, 'Nombramiento', '2021/02/21')],
    [Keys.TESTING_FIRST, new Referencia('https://www.paradigmadigital.com/dev/principio-first-aumentar-la-calidad-tests-unitarios/', 'Principio FIRST', TESTING_KEY, 'Principio FIRST', '2021/02/21')],
    [Keys.TESTING_DATA_SUT_DOC, new Referencia('https://www.javiergarzas.com/2015/09/que-estoy-probando-y-cuales-son-mis-dependencias-en-testing.html', 'SUT & DOC', TESTING_KEY, 'SUT & DOC', '2021/02/21', '2024/07/14')],
    [Keys.TESTING_MOCKS, new Referencia('https://www.codurance.com/publications/2019/04/08/introduction-to-test-doubles', 'Mocks', TESTING_KEY, 'Mocks', '2021/02/21')],
    [Keys.TESTING_AAA_GWT, new Referencia('https://medium.com/beyond-the-brackets/mastering-testing-patterns-aaa-gwt-and-beyond-3e7f21e37d88', 'Patrones de pruebas', TESTING_KEY, 'AAA & GWT', '2024/07/11', '2026/02/08')
        .addRelatedItems(Keys.PEOPLE_LANGUAGE_UBICUOS, Keys.ESTRATEGIAS_DESARROLLO_BDD, Keys.ESTRATEGIAS_DESARROLLO_TDD, Keys.PRINCIPIOS_DRY)
        .addMoreReferences('https://softwareengineering.stackexchange.com/questions/308160/differences-between-given-when-then-gwt-and-arrange-act-assert-aaa')
    ],
    [Keys.TESTING_PIRAMIDE, new Referencia('https://medium.com/@wc.testing.qa/la-famosa-pir%C3%A1mide-de-cohn-y-la-dura-realidad-e1250dfbe5f3', 'Piramide de tests', TESTING_KEY, 'Piramide de tests', '2021/04/17', '2024/12/26')],
    [Keys.TESTING_TRIANGULO, new Referencia('https://proyectosagiles.org/triangulo-hierro/', 'Triangulo de Hierro', TESTING_KEY, 'Triangulo de Hierro', '2021/04/17', '2026/02/07')
        .addMoreReferences('https://www.linkedin.com/posts/jgarzas_alcance-tiempo-y-coste-el-cliente-s%C3%B3lo-activity-7425237597343596544-7cpO/')
    ],
    [Keys.TESTING_COBERTURA, new Referencia('https://www.atlassian.com/es/continuous-delivery/software-testing/code-coverage', 'Cobertura de pruebas', TESTING_KEY, 'Cobertura', '2021/04/17', '2026/10/30')
        .addRelatedItems(Keys.CALIDAD_CODING_PRINCIPLES, Keys.CD_CI_CI_CD)
        .addMoreReferences('https://stackoverflow.com/questions/22802698/whats-the-difference-between-dead-code-and-unreachable-code')
    ],
    [Keys.TESTING_FALSES_POSITIVES_NEGATIVES, new Referencia('https://www.browserstack.com/guide/false-positives-and-false-negatives-in-testing', 'Falsos positivos & Falsos negativos', TESTING_KEY, 'Falsos Resultados', '2024/07/11', '2025/04/26')],
    [Keys.TESTING_QUALITY_ASSURANCE, new Referencia('https://www.bbvaapimarket.com/es/mundo-api/que-es-qa-y-por-que-no-debe-faltar-en-tu-proyecto/', '¿ Que es QA ?', TESTING_KEY, 'Quality Assurance', '2021/06/19', '2025/03/15')
        .addRelatedItems(Keys.PEOPLE_GESTION_EXPECTATIVAS)
    ],
    [Keys.TESTING_DATA_CREATION, new Referencia('https://www.linkedin.com/pulse/creating-test-data-object-mother-builder-patterns-alves-pimenta/', 'Patrones de creación de datos', TESTING_KEY, 'Creación de datos', '2024/07/11')],
    [Keys.TESTING_FIVE_FACTORS, new Referencia('https://madeintandem.com/blog/five-factor-testing/', 'Five Factor Testing', TESTING_KEY, 'Five Factor Testing', '2025/03/02')
        .addRelatedItems(Keys.VERSIONAMIENTO_DOCUMENTATION, Keys.ANALISIS_OPINIONATED_NO, Keys.REFACTORING_LEGACY_CODE_I)
    ],
    [Keys.TESTING_BUG, new Referencia('https://testgrid.io/blog/bug-life-cycle/', 'Ciclo de vida de un Error(Bug)', TESTING_KEY, 'Bugs', '2025/04/23')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_DEBUGGING, Keys.BUENAS_PRACTICAS_LOGGING, Keys.PEOPLE_CAPA_8, Keys.BUILD_ERRORS_AND_EXCEPTIONS)
    ],
    [Keys.TESTING_INTEGRATION, new Referencia('https://qalified.com/es/blog/pruebas-de-integracion-que-son/', 'Pruebas de Integración', TESTING_KEY, 'Integracion', '2025/09/10', '2026/03/16')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_BOTTOM_UP_AND_TOP_DOWN, Keys.PATRONES_ADVANCED_FOR_INTEGRATION, Keys.POO_COUPLING_AND_COHESION, Keys.METODOLOGIAS_MODEL_BING_BANG, Keys.CD_CI_RULES, Keys.FRAMEWORKS_IOD_SPRING)
        .addMoreReferences('https://www.baeldung.com/spring-tests')
    ],
    [Keys.TESTING_E2E, new Referencia('https://martinfowler.com/articles/practical-test-pyramid.html', 'Pruebas E2E & Aceptación', TESTING_KEY, 'E2E & Aceptación', '2026/03/16')
        .addRelatedItems(Keys.CD_CI_CI_CD, Keys.ESTRATEGIAS_DESARROLLO_BDD)
        .addMoreReferences('https://stackoverflow.com/questions/6453235/what-does-damp-not-dry-mean-when-talking-about-unit-tests')
    ],
    [Keys.TESTING_CONTRACT_TESTING, new Referencia('https://www.paradigmadigital.com/dev/patrones-arquitectura-microservicios-consumer-driven-contract-testing/', 'Contract Testing', TESTING_KEY, 'Contract Testing', '2025/08/19')
        .addRelatedItems(Keys.POO_DESIGN_BY_CONTRACT, Keys.PATRONES_ADVANCED_FOR_INTEGRATION, Keys.MICROSERVICES_EVENTS_VS_REQUEST_RESPONSE, Keys.ANALISIS_DOMAIN_EVENTS, Keys.APIS_API_FIRST_VS_CODE_FIRST, Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION, Keys.CD_CI_DEPLOYMENT_PIPELINES, Keys.VERSIONAMIENTO_BACKWARD_AND_BREAKING_CHANGES)
        .addMoreReferences('https://medium.com/@chinthakadd/contract-testing-for-event-driven-architectures-can-we-do-we-and-how-do-we-177c8e9acfc7')
    ],
    [Keys.TESTING_PROPERTY_TESTING_FUZZING_TESTING, new Referencia('https://www.mayhem.security/blog/what-is-property-based-testing', 'Property Testing & Fuzz Testing', TESTING_KEY, 'Property/Fuzz Testing', '2025/11/22')
        .addRelatedItems(Keys.ANALISIS_COMPORTAMIENTO, Keys.COMPILACION_AUTOMATAS, Keys.TESTING_ADVANCED_MUTATION, Keys.APIS_TESTING, Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION, Keys.POO_DESIGN_BY_CONTRACT_PARTS, Keys.META_CARACTERISTICAS_EXCEPTIONS)
        .addMoreReferences('https://www.mayhem.security/blog/property-based-fuzzing', 'https://www.mayhem.security/blog/useful-properties-to-check-with-fuzz-testing')
    ],
    [Keys.TESTING_TAUTOLOGY_TESTS, new Referencia('https://medium.com/@rowillia/tautology-tests-7dabd81ade30', 'Tautology Tests', TESTING_KEY, 'Tautology Tests', '2026/10/29')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_STATIC_CODE_ANALYSIS, Keys.CONOCIMIENTOS_EMPIRICOS_CODE_MAINTAINER, Keys.ESTRATEGIAS_DESARROLLO_BDD, Keys.BUENAS_PRACTICAS_GOOD_HABITS_II)
    ]
]);

export const TESTING_ADVANCED_KEY = 'Testing-Avanzado';
export const TESTING_ADVANCED_REF = new Map<string, Referencia>([
    [Keys.TESTING_ADVANCED_CAJA_NEGRA_CAJA_BLANCA, new Referencia('https://www.testermoderno.com/caja-blanca-vs-caja-negra/', 'Tests de Caja Negra & Caja Blanca', TESTING_ADVANCED_KEY, 'Caja Negra & Blanca', '2021/09/23', '2025/07/06')],
    [Keys.TESTING_ADVANCED_VALOR_LIMITE, new Referencia('https://www.linkedin.com/pulse/an%C3%A1lisis-de-valores-l%C3%ADmite-asegurando-la-calidad-en-los-oscar-trejo-taeff/', 'Valores limite', TESTING_ADVANCED_KEY, 'Valores Limites', '2024/07/14', '2025/01/04')],
    [Keys.TESTING_CLASES_EQUIVALENCIA, new Referencia('https://katalon.com/resources-center/blog/equivalence-class-partitioning-guide', 'Clases de equivalencia', TESTING_ADVANCED_KEY, 'Equivalencias', '2024/07/14', '2025/07/07')],
    [Keys.TESTING_GRAFOS_CAUSA_EFECTO, new Referencia('https://www.softwaretestinghelp.com/cause-and-effect-graph-test-case-writing-technique/', 'Grafos Causa -> Efecto', TESTING_ADVANCED_KEY, 'Causa -> Efecto', '2024/07/14', '2025/07/07')],
    [Keys.TESTING_ADVANCED_TYPES_TESTS, new Referencia('https://www.softwaretestinghelp.com/types-of-software-testing/', 'Clasificación de las pruebas', TESTING_ADVANCED_KEY, 'Tipos de pruebas', '2021/10/15')],
    [Keys.TESTING_ADVANCED_OUTSIDE_INSIDE, new Referencia('https://www.adictosaltrabajo.com/2016/01/29/tdd-outside-in-vs-inside-out/', 'TDD: Outside-In VS Inside-out', TESTING_ADVANCED_KEY, 'Outside & Inside', '2022/01/27', '2024/07/14')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_TDD)
    ],
    [Keys.TESTING_ADVANCED_CASOS_DE_PRUEBA, new Referencia('https://medium.com/grupo-carricay/qu%C3%A9-son-los-casos-de-pruebas-4893799b5b84', 'Casos de prueba', TESTING_ADVANCED_KEY, 'Casos de prueba', '2022/04/12', '2026/03/18')
        .addRelatedItems(Keys.USER_HISTORIES_USER_HISTORIES, Keys.ESTRATEGIAS_DESARROLLO_ATDD, Keys.AGILES_REQUISITOS_AGILES)
    ],
    [Keys.TESTING_ADVANCED_CORNER_AND_EDGE_CASE, new Referencia('https://www.educative.io/answers/corner-case-vs-edge-case', 'Corner Case Vs Edge Case', TESTING_ADVANCED_KEY, 'Corner & Edge Case', '2026/03/18')
        .addRelatedItems(Keys.USER_HISTORIES_USE_CASE_REQUISITOS)
    ],
    [Keys.TESTING_ADVANCED_USES_CASES, new Referencia('https://blogs.encamina.com/piensa-en-software-desarrolla-en-colores/qa-caso-de-uso-vs-caso-de-prueba/', 'Casos de uso', TESTING_ADVANCED_KEY, 'Casos de uso', '2022/04/23', '2025/05/04')
        .addRelatedItems(Keys.USER_HISTORIES_USE_CASE_REQUISITOS, Keys.UML_USE_CASES)
    ],
    [Keys.TESTING_ADVANCED_SMELLS_CODES_I, new Referencia('https://codingcraftsman.wordpress.com/2018/09/27/test-smells/', 'Smells codes en testing I', TESTING_ADVANCED_KEY, 'Smells codes en testing I', '2022/06/01')],
    [Keys.TESTING_ADVANCED_SMELLS_CODES_II, new Referencia('https://codingcraftsman.wordpress.com/2018/09/27/test-smells/', 'Smells codes en testing II', TESTING_ADVANCED_KEY, 'Smells codes en testing II', '2022/06/02')],
    [Keys.TESTING_ADVANCED_MUTATION, new Referencia('https://spa.myservername.com/what-is-mutation-testing', 'Tests de mutación', TESTING_ADVANCED_KEY, 'Pruebas de mutación', '2022/06/06')],
    [Keys.TESTING_ADVANCED_ANTI_PATTERNS, new Referencia('https://agileinaflash.blogspot.com/2009/06/tdd-antipatterns.html', 'TDD Antipatrones', TESTING_ADVANCED_KEY, 'TDD Antipatrones', '2024/07/14')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_TDD, Keys.TESTING_DATA_SUT_DOC)
    ],
    [Keys.TESTING_ADVANCED_APDEX, new Referencia('https://www.techtarget.com/searchitoperations/definition/Application-Performance-Index-Apdex', 'Application Performance Index', TESTING_ADVANCED_KEY, 'Apdex', '2024/12/16')
        .addRelatedItems(Keys.OBSERVABILIDAD_MONITORING, Keys.APIS_TESTING)
    ],
    [Keys.TESTING_ADVANCED_COSTS, new Referencia('https://fastercapital.com/es/contenido/Costo-de-las-pruebas--como-calcular-el-costo-de-verificar-la-calidad-o-el-rendimiento-de-un-producto-o-sistema.html', 'Costos del Testing', TESTING_ADVANCED_KEY, 'Costos', '2025/01/04')],
    [Keys.TESTING_ADVANCED_ISOLATION, new Referencia('https://mrslavchev.com/2018/08/03/hindsight-lessons-about-automation-test-isolation-principle/', 'Aislamiento de pruebas', TESTING_ADVANCED_KEY, 'Aislamiento', '2025/02/02')],
    [Keys.TESTING_ADVANCED_CHARGE, new Referencia('https://www.headspin.io/blog/best-performance-testing-tools', 'Pruebas de carga', TESTING_ADVANCED_KEY, 'Performance', '2025/02/11')
        .addRelatedItems(Keys.ANALISIS_DATA_DSL, Keys.OBSERVABILIDAD_OBSERVABILITY, Keys.EJECUCION_MEMORY_SAFETY, Keys.VERSIONAMIENTO_LICENSES)
    ],
    [Keys.TESTING_ADVANCED_ARCH_UNIT, new Referencia('https://www.baeldung.com/java-archunit-intro', 'Tests sobre la Arquitectura', TESTING_ADVANCED_KEY, 'ArchUnit', '2025/03/06')
        .addRelatedItems(Keys.META_ESTRUCTURAS_VERTICAL_AND_HORIZONTAL, Keys.ARQUITECTURAS_IMPORTANT_CONCEPTS, Keys.ARQUITECTURAS_IMPL_MVC, Keys.ESTRATEGIAS_DESARROLLO_DDD)
    ],
    [Keys.TESTING_ADVANCED_ENVIRONMENT, new Referencia('https://www.abtasty.com/blog/test-environment/', 'Pruebas por Environment (ambiente)', TESTING_ADVANCED_KEY, 'Entornos', '2025/05/04')
        .addRelatedItems(Keys.CD_CI_DEPLOYMENT_PIPELINES, Keys.CALIDAD_ANALYST_QA, Keys.ESTRATEGIAS_DESARROLLO_SDLC, Keys.GIT_BRANCHS_STRATEGIES, Keys.CD_CI_DEPLOYMENT_PATTERNS, Keys.EJECUCION_FEATURE_FLAGS)
    ],
    [Keys.TESTING_ADVANCED_PERFORMANCE, new Referencia('https://es.abstracta.us/blog/metricas-pruebas-performance-software/', 'Metricas & Performance', TESTING_ADVANCED_KEY, 'Metricas & Performance', '2025/07/07')],
    [Keys.TESTING_ADVANCED_SHIFT_LEFT_SHIFT_RIGHT, new Referencia('https://es.abstracta.us/blog/shift-left-right-testing-software-enfoques/', 'Shift-Left & Shift-Right Testing', TESTING_ADVANCED_KEY, 'Shift-Left & Shift-Right', '2025/09/14')
        .addRelatedItems(Keys.METODOLOGIAS_CASCADA, Keys.METODOLOGIAS_AGILES, Keys.ESTRATEGIAS_DESARROLLO_TDD, Keys.ESTRATEGIAS_DESARROLLO_BDD, Keys.CD_CI_CI_CD, Keys.REQUISITOS_NO_FUNCIONALES, Keys.CD_CI_DEV_OPS, Keys.CD_CI_DEPLOYMENT_PATTERNS)
    ],
    [Keys.TESTING_ADVANCED_DEFECT_RATE, new Referencia('https://axify.io/blog/defect-rate', 'Tasa de defectos', TESTING_ADVANCED_KEY, 'Defect Rate', '2026/02/22')
        .addRelatedItems(Keys.META_ESTRUCTURAS_SISTEMAS_COMPLEJOS, Keys.CALIDAD_CODE_REVIEWS, Keys.BUENAS_PRACTICAS_STATIC_CODE_ANALYSIS, Keys.PEOPLE_CUSTOMER_LOYALTY, Keys.WEB_USER_INTERFACE, Keys.WEB_USER_XPERIENCE, Keys.ESTRATEGIAS_DESARROLLO_SDLC, Keys.CALIDAD_CODE_REVIEWS, Keys.CALIDAD_DORA_SPACE_METRICS, Keys.REFACTORING_DEUDA_TECNICA_TYPES)
    ],
    [Keys.TESTING_ADVANCED_HEISENBERG_BUG, new Referencia('https://medium.com/@vndpal/the-heisenberg-bug-how-to-debug-bugs-that-disappear-9c41affc9500', 'Heisenberg Bug', TESTING_ADVANCED_KEY, 'Heisenberg Bug', '2026/04/19')
        .addRelatedItems(Keys.CD_CI_DEPLOYMENT_PATTERNS, Keys.SECURITY_ATTACK_CONDICION_CARRERA_TOCTOU, Keys.APIS_LATENCY_THROUGHPUT_BANDWITH)
        .addMoreReferences('https://franverona.com/blog/heisenbug-el-bug-que-cambia-mientras-se-depura', 'https://qpoint.io/blog/debugging-server-heisenbugs/')
    ]
]);

export const REFACTORING_KEY = 'Refactorizacion';
export const REFACTORING_REF = new Map<string, Referencia>([
    [Keys.REFACTORING_CLEAN_CODE, new Referencia('https://refactoring.guru/es/refactoring/what-is-refactoring', '¿ Que es Codigó Limpio ?', REFACTORING_KEY, 'Codigó Limpio', '2021/01/16', '2026/03/07')
        .addRelatedItems(Keys.PRINCIPIOS_KISS, Keys.PRINCIPIOS_DRY, Keys.PRINCIPIOS_YAGNI, Keys.CONOCIMIENTOS_EMPIRICOS_CODE_MAINTAINER)
    ],
    [Keys.REFACTORING_ERRORS_ON_CLEAN_CODE, new Referencia('https://medium.com/@vndpal/10-popular-clean-code-practices-that-do-more-harm-than-good-5ddcf7db90f8', 'Errores a evitar en el Codigó Limpio', REFACTORING_KEY, 'Errores & Codigó Limpio', '2026/03/07')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_INDIRECTION, Keys.POO_COUPLING_AND_COHESION, Keys.TESTING_PRINCIPLES, Keys.MALAS_PRACTICAS_OVER_ENGINEERING, Keys.BUENAS_PRACTICAS_EXCEPTIONS)
        .addMoreReferences('https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction')
    ],
    [Keys.REFACTORING_DEUDA_TECNICA, new Referencia('https://refactoring.guru/es/refactoring/technical-debt', 'Deuda tecnica', REFACTORING_KEY, 'Deuda tecnica', '2021/01/16')],
    [Keys.REFACTORING_DEUDA_TECNICA_TYPES, new Referencia('https://www.ionos.es/digitalguide/paginas-web/desarrollo-web/deuda-tecnica-explicada/', 'Tipos de deuda tecnica', REFACTORING_KEY, 'Tipos de deuda', '2021/03/27', '2025/07/05')
        .addRelatedItems(Keys.AGILES_MANIFEST_AGIL, Keys.CALIDAD_CLEAN_CODE)
        .addMoreReferences('https://martinfowler.com/bliki/TechnicalDebtQuadrant.html')
    ],
    [Keys.REFACTORING_COMMENT_DEUDA, new Referencia('https://www.scrummanager.net/bok/index.php?title=Deuda_t%C3%A9cnica', 'Comentarios especiales', REFACTORING_KEY, 'Comentar la deuda', '2021/03/27')],
    [Keys.REFACTORING_WHEN, new Referencia('https://refactoring.guru/es/refactoring/when', '¿ Cuando Refactorizar ?', REFACTORING_KEY, '¿ Cuando ?', '2021/01/16', '2025/07/05')],
    [Keys.REFACTORING_HOW, new Referencia('https://refactoring.guru/es/refactoring/how-to', '¿ Como Refactorizar ? ', REFACTORING_KEY, '¿ Como ?', '2021/01/16', '2025/07/05')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_BDD, Keys.TESTING_ADVANCED_TYPES_TESTS, Keys.CALIDAD_CLEAN_CODE, Keys.CONOCIMIENTOS_EMPIRICOS_BOYS_SCOUTS, Keys.META_ESTRUCTURAS_DEPRECATION, Keys.LEYES_HYRUM, Keys.CALIDAD_CODE_REVIEWS, Keys.POO_COUPLING_AND_COHESION, Keys.BUENAS_PRACTICAS_COMPLEJIDAD_COGNITIVA)
        .addMoreReferences('https://blog.stackademic.com/i-refactored-100-000-lines-of-java-code-these-12-rules-saved-me-3ece7245f174')
    ],
    [Keys.REFACTORING_WHY, new Referencia('https://medium.com/javarevisited/7-warning-signs-your-codebase-is-becoming-legacy-and-how-to-fix-it-0cfdc693196e', 'Señales para identificar legacy code', REFACTORING_KEY, '¿ Porque ?', '2026/11/22')
        .addRelatedItems(Keys.AGILES_DEUDA_TECNICA, Keys.CD_CI_RUNBOOK, Keys.POO_COUPLING_AND_COHESION, Keys.CONOCIMIENTOS_EMPIRICOS_PASTA_THEORY, Keys.BUENAS_PRACTICAS_GOOD_HABITS_II, Keys.TESTING_ADVANCED_TYPES_TESTS, Keys.TESTING_COBERTURA, Keys.TESTING_E2E, Keys.CONOCIMIENTOS_EMPIRICOS_BREAKING_PRODUCTION_LESSONS, Keys.VERSIONAMIENTO_MANAGEMENT_DEPENDENCIES, Keys.AGILES_ESTIMATION_LAWS, Keys.CALIDAD_CODE_ROT, Keys.LEYES_BUS_FACTOR)
        .addMoreReferences('https://www.adamtornhill.com/articles/crimescene/codeascrimescene.htm')
    ],
    [Keys.REFACTORING_TECNICAS, new Referencia('https://refactoring.guru/es/refactoring/techniques', 'Tecnicas para Refactorizar', REFACTORING_KEY, 'Tecnicas', '2021/08/15', '2025/07/05')
        .addRelatedItems(Keys.PRINCIPIOS_SLAP, Keys.BUENAS_PRACTICAS_INDIRECTION, Keys.POO_COUPLING_AND_COHESION, Keys.BUENAS_PRACTICAS_COMPLEJIDAD_COGNITIVA)
    ],
    [Keys.REFACTORING_WHEN_NOT, new Referencia('https://www.digite.com/agile/refactorizacion-en-agil/', 'Cuando No Refactorizar', REFACTORING_KEY, 'Cuando No', '2023/01/22', '2026/08/04')
        .addMoreReferences('https://www.techtarget.com/whatis/definition/yak-shaving')
    ],
    [Keys.REFACTORING_LEGACY_CODE_I, new Referencia('https://jesuslc.com/2020/11/21/tecnicas-para-mantener-al-legacy-code-bajo-control/', 'Refactorizar el Legacy Code I', REFACTORING_KEY, 'Refactor en Legacy code I', '2023/02/05', '2025/03/02')
        .addRelatedItems(Keys.VERSIONAMIENTO_DOCUMENT_ARQUITECTURE)
    ],
    [Keys.REFACTORING_LEGACY_CODE_II, new Referencia('https://itnext.io/legacy-code-chesterton-fence-vs-%C3%B3lafurs-yellow-box-45f3cb040c05', 'Refactorizar el Legacy Code II', REFACTORING_KEY, 'Refactor en Legacy code II', '2025/12/09')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_COMPLEJIDAD, Keys.GIT_DEPURATION, Keys.TESTING_COBERTURA)
    ],
    [Keys.REFACTORING_MANAGE_DEUDA_TECNICA, new Referencia('https://newsletter.techworld-with-milan.com/p/how-to-deal-with-technical-debt', 'Manejo de la deuda tecnica', REFACTORING_KEY, '¿ Como manejarla ?', '2024/05/12')
        .addRelatedItems(Keys.LEYES_CONWAY, Keys.AGILES_MOSCOW_RICE)
    ],
    [Keys.REFACTORING_MANAGE_DEPENDENCIES, new Referencia('https://levelup.gitconnected.com/world-of-dependencies-4639100d16ef', 'Manejo de las dependencias', REFACTORING_KEY, 'Dependencias', '2024/06/09')
        .addRelatedItems(Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS, Keys.ARQUITECTURAS_IMPL_CAPAS, Keys.FRAMEWORKS_IOD, Keys.SMELL_CODES_DESGLOSE)
    ],
    [Keys.REFACTORING_CIRCULAR_DEPENDENCIES, new Referencia('https://medium.com/@louismrc/fix-your-circular-dependencies-with-dependency-inversion-e22b6f4c9510', 'Dependencias Circulares', REFACTORING_KEY, 'Dependencias Circulares', '2026/07/06')
        .addRelatedItems(Keys.FRAMEWORKS_IOD, Keys.BUENAS_PRACTICAS_INDIRECTION, Keys.POO_COUPLING_AND_COHESION, Keys.FRAMEWORKS_SPRING_ANNOTATIONS, Keys.POO_ABSTRACTIONS)
        .addMoreReferences('https://www.baeldung.com/circular-dependencies-in-spring')
    ],
    [Keys.REFACTORING_GOOD_AND_BAD_PRACTICES, new Referencia('https://www.builder.io/blog/good-vs-bad-refactoring', 'Buenas & Malas practicas', REFACTORING_KEY, 'Buenas & Malas practicas', '2024/09/08')
        .addRelatedItems(Keys.WEB_SEO, Keys.PRINCIPIOS_KISS)
    ],
    [Keys.REFACTORING_REWRITE_TRAP, new Referencia('https://levelup.gitconnected.com/the-endless-rewrite-why-developers-fall-into-the-start-from-scratch-trap-and-how-to-avoid-it-4a2246837ac5', 'Refactorización & Reconstrucción', REFACTORING_KEY, 'Reconstrucción', '2025/01/01')
        .addRelatedItems(Keys.CONOCIMIENTOS_PSICOLOGICOS_COSTO_HUNDIDO, Keys.PATRONES_ADVANCED_STRANGLER_FIG)
    ],
    [Keys.REFACTORING_MODERNIZATION_LEGACY, new Referencia('https://martinfowler.com/articles/patterns-legacy-displacement/', 'Modernización del legado', REFACTORING_KEY, 'Modernización', '2025/08/10')
        .addRelatedItems(Keys.NUBE_MIGRATIONS, Keys.REQUISITOS_BUSINESS_VALUE, Keys.AGILES_OUTPUT_AND_OUTCOME, Keys.PRINCIPIOS_DIVIDE_AND_CONQUER, Keys.ANALISIS_TACTIC_DESIGN, Keys.METODOLOGIAS_AGILES, Keys.MICROSERVICES_ARQUITECTURAS, Keys.LEYES_CONWAY, Keys.META_ESTRUCTURAS_SISTEMAS_COMPLEJOS)
    ]
]);

export const REQUISITOS_KEY = 'Requisitos';
export const REQUISITOS_REF = new Map<string, Referencia>([
    [Keys.REQUISITOS_FUNCIONALES, new Referencia('https://medium.com/@requeridosblog/requerimientos-funcionales-y-no-funcionales-ejemplos-y-tips-aa31cb59b22a', 'Requisitos funcionales', REQUISITOS_KEY, 'Funcionales', '2021/02/21')],
    [Keys.REQUISITOS_NO_FUNCIONALES, new Referencia('https://medium.com/@requeridosblog/requerimientos-funcionales-y-no-funcionales-ejemplos-y-tips-aa31cb59b22a', 'Requisitos No funcionales', REQUISITOS_KEY, 'NO Funcionales', '2021/02/21')],
    [Keys.REQUISITOS_BUSINESS_VALUE, new Referencia('https://www.elproximopaso.net/2012/03/8-otra-maneras-de-definir-el-valor-de.html', 'El valor del negocio', REQUISITOS_KEY, 'El Negocio', '2021/02/21', '2024/09/27')
        .addRelatedItems(Keys.AGILES_MOSCOW_RICE)
    ],
    [Keys.REQUISITOS_AMBIGUITY, new Referencia('https://www.blmovil.com/la-importancia-de-una-buena-captura-de-requisitos-en-el-desarrollo-de-software/', 'Evitar la ambiguedad', REQUISITOS_KEY, 'Evitar la ambiguedad', '2024/09/27')],
    [Keys.REQUISITOS_QUALITY, new Referencia('https://platzi.com/tutoriales/1248-pro-arquitectura/5498-atributos-de-calidad-de-un-producto-de-software/', 'Atributos de calidad', REQUISITOS_KEY, 'Atributos de calidad', '2021/02/21')],
    [Keys.REQUISITOS_TRADE_OFF, new Referencia('https://medium.com/analysts-corner/those-other-requirements-quality-attributes-and-their-inescapable-tradeoffs-31dc0691974d', 'Sacrificios y ganancias', REQUISITOS_KEY, 'Trade-offs', '2021/06/22')],
    [Keys.REQUISITOS_OBJETIVOS, new Referencia('https://www.pqforce.com/es/blog/objetivos-frente-a-requisitos-cual-es-la-diferencia/', 'Objetivos & Requisitos', REQUISITOS_KEY, 'Objetivos & Requisitos', '2022/10/10')],
    [Keys.REQUISITOS_REQUIREMENTS_CHANGE, new Referencia('https://www.javiergarzas.com/2021/04/en-un-sistema-software-los-requisitos-casi-siempre-van-a-cambiar.html', 'Los requisitos cambian', REQUISITOS_KEY, 'Cambios', '2024/03/10')],
    [Keys.REQUISITOS_REQUIREMENTS_ENGINEERING, new Referencia('https://xebrio.com/requirements-engineering/', 'Ingenieria y Toma de Requisitos', REQUISITOS_KEY, '¿ Como Tomarlos ?', '2024/09/27')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_SDLC)
    ],
    [Keys.REQUISITOS_KPI_OKR, new Referencia('https://asana.com/es/resources/okr-vs-kpi', 'KPI & OKR', REQUISITOS_KEY, 'KPI & OKR', '2022/12/30', '2025/01/18')
        .addRelatedItems(Keys.AGILES_DEMING, Keys.CALIDAD_METRICS_SOFTWARE)
    ],
    [Keys.REQUISITOS_PRAGMATIC_ENGINEER, new Referencia('https://newsletter.eng-leadership.com/p/how-to-be-pragmatic-as-an-engineer', 'Como ser pragmatico', REQUISITOS_KEY, 'Ingeniero Pragmatico', '2026/02/23')
        .addRelatedItems(Keys.PRINCIPIOS_KISS, Keys.PRINCIPIOS_OCCAM, Keys.PRINCIPIOS_YAGNI, Keys.CONOCIMIENTOS_EMPIRICOS_LESSONS_AND_LEADER_TECHNICAL, Keys.AGILES_PRIORITIZATION, Keys.MALAS_PRACTICAS_OVER_ENGINEERING, Keys.CONOCIMIENTOS_EMPIRICOS_CODE_MAINTAINER, Keys.ARQUITECTURAS_MISTAKES_II, Keys.PEOPLE_PEOPLE_PROCESS_TECNOLOGY)
    ],
    [Keys.REQUISITOS_BRD_PRD_SDD_TDD, new Referencia('https://medium.com/@habibullah.diu/understanding-brd-prd-sdd-tsd-the-blueprint-of-modern-software-engineering-689aac9acc0b', 'BRD, PRD, SDD, TSD', REQUISITOS_KEY, 'BRD, PRD, SDD, TSD', '2026/07/20')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_SDLC, Keys.VERSIONAMIENTO_DOCUMENT_ARQUITECTURE, Keys.LEYES_LEHMAN, Keys.CALIDAD_ANALYST_QA, Keys.CD_CI_DEV_OPS, Keys.ANALISIS_HIGH_LEVEL_VS_LOW_LEVEL, Keys.PEOPLE_PRODUCT_CHALLENGES, Keys.ESTRATEGIAS_DESARROLLO_BOTTOM_UP_AND_TOP_DOWN)
        .addMoreReferences('https://asana.com/es/resources/business-requirements-document-template', 'https://www.atlassian.com/es/agile/product-management/requirements', 'https://www.atlassian.com/work-management/knowledge-sharing/documentation/software-design-document', 'https://refact.co/insights/digital-product/technical-specification-document')
    ],
    [Keys.REQUISITOS_REQUIREMENTS_IA, new Referencia('https://www.linkedin.com/posts/jgarzas_con-ia-qu%C3%A9-viene-despu%C3%A9s-de-historias-share-7529484621475102720-wFdp/', 'Requisitos para la IA', REQUISITOS_KEY, 'Requisitos para la IA', '2026/12/13')
        .addRelatedItems(Keys.USER_HISTORIES_USER_HISTORIES, Keys.METODOLOGIAS_SPEC_DRIVEN_DEVELOPMENT)
    ]
]);

export const PRINCIPIOS_KEY = 'Principios';
export const PRINCIPIOS_REF = new Map<string, Referencia>([
    [Keys.PRINCIPIOS_SOLID, new Referencia('https://profile.es/blog/principios-solid-desarrollo-software-calidad/', 'Principios SOLID', PRINCIPIOS_KEY, 'SOLID', '2021/01/09')],
    [Keys.PRINCIPIOS_KISS, new Referencia('https://manuelzapata.co/principio-kiss-keep-it-simple-stupid/', 'Mantenlo simple, estupido', PRINCIPIOS_KEY, 'KISS', '2021/01/09')],
    [Keys.PRINCIPIOS_YAGNI, new Referencia('https://www.genbeta.com/desarrollo/la-navaja-de-occam-kiss-y-yagni-la-simplicidad-en-el-codigo-no-deberia-ser-solo-postureo-developer', 'No vas a necesitarlo', PRINCIPIOS_KEY, 'YAGNI', '2021/01/09', '2025/05/24')],
    [Keys.PRINCIPIOS_OCCAM, new Referencia('https://www.genbeta.com/desarrollo/la-navaja-de-occam-kiss-y-yagni-la-simplicidad-en-el-codigo-no-deberia-ser-solo-postureo-developer', 'La navaja de Occam', PRINCIPIOS_KEY, 'Occam', '2021/01/09')],
    [Keys.PRINCIPIOS_DRY, new Referencia('https://medium.com/@psdevraye/mastering-the-dry-principle-in-java-a-guide-to-cleaner-code-afd889bfca42', 'No te repitas', PRINCIPIOS_KEY, 'DRY', '2021/01/09', '2024/10/18')],
    [Keys.PRINCIPIOS_HOLLYWOOD, new Referencia('https://www.genbeta.com/desarrollo/doce-principios-de-diseno-que-todo-desarrollador-deberia-conocer', 'No nos llames, nosotros te llamamos', PRINCIPIOS_KEY, 'Hollywood', '2021/01/19')],
    [Keys.PRINCIPIOS_TELL_DONT_ASK, new Referencia('https://www.disrupciontecnologica.com/tell-dont-ask/', 'Dile, no le preguntes', PRINCIPIOS_KEY, 'Tell, Don´t Ask', '2025/02/02', '2025/12/07')
        .addRelatedItems(Keys.PATRONES_ENRICHED_MODEL, Keys.ARQUITECTURAS_CLEAN)
        .addMoreReferences('https://medium.com/@gopi_ck/561351353693')
    ],
    [Keys.PRINCIPIOS_STUPID, new Referencia('https://williamdurand.fr/2013/07/30/from-stupid-to-solid-code/', 'NO seas S.T.U.P.I.D', PRINCIPIOS_KEY, 'STUPID', '2021/08/09')],
    [Keys.PRINCIPIOS_TWICE_ONE, new Referencia('https://betterprogramming.pub/measure-twice-cut-once-isnt-very-agile-3af456d932b9', 'Mide 2 veces, Corta 1 vez', PRINCIPIOS_KEY, 'Mide 2 veces, Corta 1 vez', '2022/08/14')],
    [Keys.PRINCIPIOS_DIVIDE_AND_CONQUER, new Referencia('https://es.khanacademy.org/computing/computer-science/algorithms/merge-sort/a/divide-and-conquer-algorithms', 'Divide y Conquistaras', PRINCIPIOS_KEY, 'Divide y venceras', '2022/09/12', '2025/08/10')
        .addRelatedItems(Keys.EJECUCION_RECURSIVIDAD)
    ],
    [Keys.PRINCIPIOS_SOC, new Referencia('https://geeksprogramming.com/key-principles-in-software-and-acronyms/', 'Separacion de Conceptos', PRINCIPIOS_KEY, 'SOC', '2024/01/13')],
    [Keys.PRINCIPIOS_POC, new Referencia('https://geeksprogramming.com/key-principles-in-software-and-acronyms/', 'Prueba de Concepto', PRINCIPIOS_KEY, 'POC', '2024/01/13')],
    [Keys.PRINCIPIOS_SLAP, new Referencia('https://medium.com/javarevisited/slap-that-ugly-code-6ec276d3a4bc', 'Principio de abstracción de un solo nivel', PRINCIPIOS_KEY, 'SLAP', '2025/02/02')],
    [Keys.PRINCIPIOS_DIP, new Referencia('https://medium.com/ssense-tech/dependency-injection-vs-dependency-inversion-vs-inversion-of-control-lets-set-the-record-straight-5dc818dc32d1', 'Principio de Inversión de Dependencias', PRINCIPIOS_KEY, 'DIP', '2025/10/26')
        .addRelatedItems(Keys.FRAMEWORKS_IOC, Keys.FRAMEWORKS_IOD, Keys.ARQUITECTURAS_WHY_CLEAN, Keys.POO_DESIGN_BY_CONTRACT, Keys.POO_DESCOMPOSITION)
    ],
    [Keys.PRINCIPIOS_AHA, new Referencia('https://www.vladimirzdrazil.com/posts/aha-principle/', 'Avoid Hasty Abstractions', PRINCIPIOS_KEY, 'AHA', '2026/06/19')
        .addRelatedItems(Keys.MALAS_PRACTICAS_OVER_ENGINEERING, Keys.CONOCIMIENTOS_PSICOLOGICOS_SESGOS_COGNITIVOS)
    ],
    [Keys.PRINCIPIOS_CQS, new Referencia('https://martinfowler.com/bliki/CommandQuerySeparation.html', 'Command-Query Separation', PRINCIPIOS_KEY, 'CQS', '2026/09/05')
        .addRelatedItems(Keys.PATRONES_ADVANCED_CQRS, Keys.POO_POO, Keys.POO_INMUTABILITY, Keys.EJECUCION_FEATURE_FLAGS)
    ]
]);

export const SECURITY_KEY = 'Seguridad';
export const SECURITY_REF = new Map<string, Referencia>([
    [Keys.SECURITY_CIBER_SECURITY, new Referencia('https://latam.kaspersky.com/resource-center/definitions/what-is-cyber-security', 'Ciberseguridad y otras amenazas', SECURITY_KEY, 'Ciberseguridad', '2021/06/14')],
    [Keys.SECURITY_CIA, new Referencia('https://www.computerweekly.com/es/opinion/Que-es-la-triada-de-la-CIA', 'Confidencialidad-Integridad-Accesibilidad ', SECURITY_KEY, 'CIA', '2021/06/19', '2024/06/16')],
    [Keys.SECURITY_NO_REPUDIO, new Referencia('https://www.unir.net/ingenieria/revista/no-repudio-seguridad-informatica/', 'No repudio', SECURITY_KEY, 'NO Repudio', '2021/06/29')],
    [Keys.SECURITY_MATRIZ_DE_RIESGOS, new Referencia('https://www.protek.com.py/novedades/objetivos-de-una-matriz-de-riesgos/', 'Matriz de Riesgo', SECURITY_KEY, 'Matriz de Riesgo', '2021/06/29', '2025/10/12')],
    [Keys.SECURITY_CIAM, new Referencia('https://auth0.com/blog/why-do-you-need-ciam/', 'CIAM', SECURITY_KEY, 'CIAM', '2022/06/30')],
    [Keys.SECURITY_LEAST_PRIVILEGE, new Referencia('https://www.cyberark.com/what-is/least-privilege/', 'Menor privilegio', SECURITY_KEY, 'Menor Privilegio', '2024/06/16')],
    [Keys.SECURITY_AUTHENTICATION_WAYS, new Referencia('https://medium.com/@iamprovidence/authentication-history-basic-digest-cookie-session-token-jwt-api-key-55d6c21be90b', 'Formas de Autenticación', SECURITY_KEY, 'Autenticación', '2024/07/21', '2025/09/28')
        .addRelatedItems(Keys.APIS_SECURITY)
        .addMoreReferences('https://blog.bytebytego.com/p/ep91-rest-api-authentication-methods', 'https://levelup.gitconnected.com/authentication-explained-when-to-use-basic-bearer-oauth2-jwt-sso-b2418c1af939')
    ],
    [Keys.SECURITY_RBAC_ABAC, new Referencia('https://www.strongdm.com/blog/rbac-vs-abac', 'Control de Acceso', SECURITY_KEY, 'Control de Acceso', '2025/01/02')],
    [Keys.SECURITY_CVE, new Referencia('https://www.fortinet.com/lat/resources/cyberglossary/cve', 'Vulnerabilidades & Exposiciones Comunes', SECURITY_KEY, 'CVE', '2025/05/18')],
    [Keys.SECURITY_ZERO_TRUST, new Referencia('https://www.cloudflare.com/es-es/learning/security/glossary/what-is-zero-trust/', 'Zero Trust & IAM', SECURITY_KEY, 'Zero trust & IAM', '2026/01/11')
        .addRelatedItems('https://www.entrust.com/blog/2023/10/zero-trust-iam-security')
    ],
    [Keys.SECURITY_HASHING_ENCRYPTION, new Referencia('https://auth0.com/blog/encoding-encryption-hashing/', 'Encoding, Encryption y Hashing', SECURITY_KEY, 'Encryption & Hashing', '2026/04/17', '2026/09/12')
        .addRelatedItems(Keys.HARDWARE_UTF8)
        .addMoreReferences('https://auth0.com/blog/adding-salt-to-hashing-a-better-way-to-store-passwords/', 'https://auth0.com/blog/how-secure-are-encryption-hashing-encoding-and-obfuscation/')
    ],
    [Keys.SECURITY_CHECKSUM_FINGERPRINT, new Referencia('https://dti-techs.gitbook.io/practical-foundations-in-cybersecurity/5.-cryptography-and-wireless-security/hashing-algorithms-and-message-integrity/understanding-hash-digest-checksum-and-fingerprint', 'Checksum, Digest y Fingerprint', SECURITY_KEY, 'Checksum & Fingerprint', '2026/11/13')
        .addRelatedItems(Keys.SYSTEM_DESIGN_CONCEPTS_III, Keys.META_ESTRUCTURAS_DEPRECATION)
    ],
    [Keys.SECURITY_IDOR, new Referencia('https://blog.hackmetrix.com/insecure-direct-object-reference/', 'Insecure Direct Object Reference', SECURITY_KEY, 'IDOR', '2026/06/15')
        .addRelatedItems(Keys.SECURITY_ATTACK_PENTEST)
    ],
    [Keys.SECURITY_ENTROPIA_KEYS, new Referencia('https://www.cloudflare.com/learning/ssl/lava-lamp-encryption/', 'Entropia y criptografia', SECURITY_KEY, 'Entropia ', '2026/06/20')
        .addRelatedItems(Keys.SECURITY_ATTACK_PROTOCOLOS)
        .addMoreReferences('https://blog.cloudflare.com/harnessing-office-chaos/', 'https://blog.cloudflare.com/chaos-in-cloudflare-lisbon-office-securing-the-internet-with-wave-motion/')
    ],
    [Keys.SECURITY_ENVINROMENT_VARIABLES, new Referencia('https://medium.com/@aedemirsen/948438ef66cc', 'Environment Variables', SECURITY_KEY, 'Variables de Ambiente', '2026/08/13')
        .addRelatedItems(Keys.TESTING_ADVANCED_ENVIRONMENT, Keys.NUBE_12_FACTORES, Keys.NUBE_IAAS_PAAS_SAAS, Keys.SECURITY_ATTACK_OWASTOP)
        .addMoreReferences('https://www.geeksforgeeks.org/javascript/what-are-environment-variables-in-development/')
    ],
    [Keys.SECURITY_ENVINROMENT_INPUT_VALIDATION, new Referencia('https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html', 'Input Validation', SECURITY_KEY, 'Input Validation', '2026/11/28')
        .addRelatedItems(Keys.SECURITY_ATTACK_OWASTOP, Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION, Keys.BUENAS_PRACTICAS_GOOD_HABITS_II, Keys.BUILD_SINTAXIS_SEMANTICA, Keys.APIS_ERRORS, Keys.META_ESTRUCTURAS_REGEX, Keys.CD_CI_DEV_SEC_OPS, Keys.APIS_SECURITY, Keys.META_CARACTERISTICAS_META_DATOS)
        .addMoreReferences('https://top10proactive.owasp.org/archive/2024/the-top-10/c3-validate-input-and-handle-exceptions', 'https://quality.arc42.org/approaches/input-sanitization-output-encoding')
    ],
    [Keys.SECURITY_CRIPTOGRAFIA_POST_CUANTICA_I, new Referencia('https://www.fundacionbankinter.org/noticias/criptografia-post-cuantica/', 'Criptografia post-cuantica I', SECURITY_KEY, 'Criptografia cuantica I', '2026/12/06')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_COMPLEJIDAD_ALGORITMICA, Keys.ANALISIS_TIME_COMPLEXITY, Keys.ANALISIS_DATA_P_VS_NP)
        .addMoreReferences('https://sudbrackmadalena.com.br/es/publicaciones/puede-la-inteligencia-artificial-haber-roto-el-rsa', 'https://sudbrackmadalena.com.br/es/publicaciones/puede-la-inteligencia-artificial-haber-roto-el-rsa-parte-2')
    ],
    [Keys.SECURITY_CRIPTOGRAFIA_POST_CUANTICA_II, new Referencia('https://openai.com/index/joint-statement-post-quantum-cryptography/', 'Criptografia post-cuantica II', SECURITY_KEY, 'Criptografia cuantica II', '2026/12/07')
        .addMoreReferences('https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities')
    ]
]);

export const SECURITY_ATTACKS_KEY = 'Ataques';
export const SECURITY_ATTACKS_REF = new Map<string, Referencia>([
    [Keys.SECURITY_ATTACK_FIREWALL, new Referencia('https://www.cisco.com/site/us/en/learn/topics/security/what-is-a-firewall.html', 'Firewall', SECURITY_ATTACKS_KEY, 'Firewall', '2024/06/16', '2026/07/16')
        .addRelatedItems(Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, Keys.APIS_GATEWAY, Keys.APIS_RATE_LIMITING)
        .addMoreReferences('https://www.cloudflare.com/es-es/learning/ddos/glossary/web-application-firewall-waf/')
    ],
    [Keys.SECURITY_ATTACK_MIDDLEWARE, new Referencia('https://aws.amazon.com/es/what-is/middleware/', 'Middleware', SECURITY_ATTACKS_KEY, 'Middleware', '2026/10/14')
        .addRelatedItems(Keys.HARDWARE_PROTOCOLS, Keys.HARDWARE_MODEL_OSI, Keys.META_ESTRUCTURAS_SERIALIZATION_FORMATS)
        .addMoreReferences('https://www.redhat.com/es/topics/middleware/what-is-middleware')
    ],
    [Keys.SECURITY_ATTACK_PROTOCOLOS, new Referencia('https://www.websecurity.digicert.com/es/es/security-topics/what-is-ssl-tls-https', 'SSL, TLS, HTTPS', SECURITY_ATTACKS_KEY, 'SSL, TLS, HTTPS', '2021/04/10', '2026/08/11')
        .addRelatedItems(Keys.HARDWARE_PROTOCOLS)
    ],
    [Keys.SECURITY_ATTACK_PROXY, new Referencia('https://www.welivesecurity.com/la-es/2020/01/02/que-es-proxy-para-que-sirve/', 'Proxy & Proxy Inverso', SECURITY_ATTACKS_KEY, 'Proxy & Proxy Inverso', '2021/04/10', '2025/02/15')],
    [Keys.SECURITY_ATTACK_CSP, new Referencia('https://auth0.com/blog/from-zero-to-hero-with-csp/', 'Content Security Police', SECURITY_ATTACKS_KEY, 'CSP', '2022/11/07')],
    [Keys.SECURITY_ATTACK_CRSF, new Referencia('https://www.welivesecurity.com/la-es/2015/04/21/vulnerabilidad-cross-site-request-forgery-csrf/', 'Cross Site Request Forgery', SECURITY_ATTACKS_KEY, 'CSRF', '2023/01/06')],
    [Keys.SECURITY_ATTACK_CONDICION_CARRERA_TOCTOU, new Referencia('https://ciberseguridad.com/amenzas/vulnerabilidades/condicion-de-carrera/', 'Race condition & TOCTOU', SECURITY_ATTACKS_KEY, 'Condición de Carrera', '2021/07/19', '2026/11/14')
        .addRelatedItems(Keys.EJECUCION_PROCESS_AND_THREADS, Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_LOCKING, Keys.PERSISTENCY_ACID, Keys.POO_INMUTABILITY)
        .addMoreReferences('https://dev.to/codewithveek/understanding-toctou-the-race-condition-hiding-in-your-code-43nh')
    ],
    [Keys.SECURITY_ATTACK_ZERO_DAY, new Referencia('https://latam.kaspersky.com/resource-center/definitions/zero-day-exploit', 'Zero Day Exploit', SECURITY_ATTACKS_KEY, 'Zero Day', '2022/01/03')],
    [Keys.SECURITY_ATTACK_LATERAL_CHANEL, new Referencia('https://ciberseguridad.com/amenzas/ataque-canal-lateral/', 'Ataques de canal lateral', SECURITY_ATTACKS_KEY, 'Canal lateral', '2022/08/18')],
    [Keys.SECURITY_ATTACK_MODEL_OSI, new Referencia('https://blog.bytebytego.com/p/ep97-10-good-coding-principles-to#%C2%A7top-network-security-cheatsheet', 'Ataques contra el Modelo OSI', SECURITY_ATTACKS_KEY, 'Modelo OSI', '2024/03/21')
        .addRelatedItems(Keys.HARDWARE_MODEL_OSI)
    ],
    [Keys.SECURITY_ATTACK_HONEYPOT, new Referencia('https://latam.kaspersky.com/resource-center/threats/what-is-a-honeypot', 'Honeypot', SECURITY_ATTACKS_KEY, 'Honeypot', '2022/01/03')],
    [Keys.SECURITY_ATTACK_PENTEST, new Referencia('https://www.hiberus.com/crecemos-contigo/pentesting-owasp-fases-metodologia/', 'Testing de intrusión', SECURITY_ATTACKS_KEY, 'Pentest', '2022/04/28')],
    [Keys.SECURITY_ATTACK_OWASTOP, new Referencia('https://owasp.org/Top10/2021/es/', 'OWASP Top 10', SECURITY_ATTACKS_KEY, 'OWASP Top 10', '2022/05/10', '2026/05/01')
        .addMoreReferences('https://owasp.org/Top10/2025/')
    ],
    [Keys.SECURITY_ATTACK_STRIDE, new Referencia('https://www.softwaresecured.com/post/stride-threat-modelling', 'STRIDE', SECURITY_ATTACKS_KEY, 'STRIDE', '2022/05/15')],
    [Keys.SECURITY_ATTACK_SUPPLY_CHAIN, new Referencia('https://www.cloudflare.com/es-es/learning/security/what-is-a-supply-chain-attack/', 'Supply Chain', SECURITY_ATTACKS_KEY, 'Supply Chain', '2026/06/14')
        .addMoreReferences('https://ecosistemastartup.com/glosario/supply-chain-que-es-guia-completa-2026/')
    ],
    [Keys.SECURITY_ATTACK_BOLA, new Referencia('https://vulnerabbit.com/blog/04-05-2026_que-es-bola-broken-object-level-authorization', 'Broken Object Level Authorization', SECURITY_ATTACKS_KEY, 'BOLA', '2026/11/05')
        .addRelatedItems(Keys.SECURITY_IDOR, Keys.APIS_SECURITY, Keys.CD_CI_DEV_SEC_OPS, Keys.SECURITY_RBAC_ABAC)
        .addMoreReferences('https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/')
    ],
]);

export const SMELL_CODES_KEY = 'Smell-Codes';
export const SMELL_CODES_REF = new Map<string, Referencia>([
    [Keys.SMELL_CODES_SMELLS_CODES, new Referencia('https://openwebinars.net/blog/code-smells-y-deuda-tecnica/', 'Smell Codes', SMELL_CODES_KEY, 'Smell Codes', '2021/06/06', '2024/12/29')
        .addRelatedItems(Keys.REFACTORING_DEUDA_TECNICA, Keys.PRINCIPIOS_DRY)
    ],
    [Keys.SMELL_CODES_TYPES, new Referencia('https://refactoring.guru/es/refactoring/smells', 'Tipos de Smell Codes', SMELL_CODES_KEY, 'Tipos', '2021/06/06')],
    [Keys.SMELL_CODES_DESGLOSE, new Referencia('https://refactoring.guru/es/refactoring/smells', 'Smell Codes por tipo', SMELL_CODES_KEY, 'Desglose', '2021/06/06')],
    [Keys.SMELL_CODES_EXCEPTIONS, new Referencia('https://refactoring.guru/es/refactoring/smells', 'Casos donde pueden ser ignorados', SMELL_CODES_KEY, 'Casos especiales', '2021/06/06')],
    [Keys.SMELL_CODES_PAY_OFF, new Referencia('https://refactoring.guru/es/refactoring/smells', 'Beneficios de corregir Code Smells', SMELL_CODES_KEY, 'Ganancias', '2021/06/06')],
    [Keys.SMELL_CODES_DESIGN, new Referencia('https://www.alpharithms.com/code-smell-492316/', 'Code smells en Diseño', SMELL_CODES_KEY, 'A nivel de Diseño', '2023/01/22')],
    [Keys.SMELL_CODES_ARCHITECTURAL_SMELLS, new Referencia('https://docs.arcan.tech/latest/architectural_smells/', 'Code smells en Arquitecturas', SMELL_CODES_KEY, 'A nivel de arquitectura', '2024/12/29')
        .addRelatedItems(Keys.POO_COUPLING_COMPONENTS, Keys.POO_COUPLING_AND_COHESION, Keys.PATRONES_GOF, Keys.POO_HERENCIA, Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE)
    ]
]);

export const PERSISTENCY_KEY = 'Bases de Datos'
export const PERSISTENCY_REF = new Map<string, Referencia>([
    [Keys.PERSISTENCY_SQL, new Referencia('https://www.w3schools.com/sql/default.asp', '¿ Que es SQL ?', PERSISTENCY_KEY, 'SQL', '2021/01/16', '2025/06/25')],
    [Keys.PERSISTENCY_DBMS, new Referencia('https://www.conectasoftware.com/magazine/glosario/dbms/', 'Software de Gestion de Bases de Datos', PERSISTENCY_KEY, 'DBMS', '2021/04/04', '2025/01/26')
        .addMoreReferences('https://www.astera.com/es/type/blog/database-management-software/')
    ],
    [Keys.PERSISTENCY_CRUD, new Referencia('https://www.ionos.es/digitalguide/paginas-web/desarrollo-web/crud-las-principales-operaciones-de-bases-de-datos/', 'Create, Read, Update, Delete', PERSISTENCY_KEY, 'CRUD', '2021/04/04', '2026/04/27')],
    [Keys.PERSISTENCY_JOINS, new Referencia('https://ingenieriadesoftware.es/tipos-sql-join-guia-referencia/', 'Tipos de Joins', PERSISTENCY_KEY, 'Joins', '2025/06/25', '2025/08/26')
        .addMoreReferences('https://vladmihalcea.com/sql-join-using/')
    ],
    [Keys.PERSISTENCY_ALGEBRA_RELACIONAL, new Referencia('https://lienzos.uv.mx/Uploads/resources/LenguajeAlgebraRelacional_18e0.pdf', 'Algebra Relacional', PERSISTENCY_KEY, 'Algebra Relacional', '2021/09/16', '2024/06/07')],
    [Keys.PERSISTENCY_DQL_DDL_DML_DCL_TCL, new Referencia('https://www.linkedin.com/posts/brijpandeyji_a-solid-grasp-of-sql-is-crucial-for-anyone-activity-7240803134258782208-ElvO/', 'DQL, DDL, DML, DCL, TCL', PERSISTENCY_KEY, 'DQL, DDL, DML, DCL, TCL', '2024/09/15', '2026/12/23')
        .addRelatedItems(Keys.PERSISTENCY_INTERMEDIATE_DATA_BASE_OBJECTS)
        .addMoreReferences('https://www.geeksforgeeks.org/sql/sql-ddl-dql-dml-dcl-tcl-commands/')
    ],
    [Keys.PERSISTENCY_INTEGRITY, new Referencia('https://intelligent-ds.com/blog/what-is-referential-integrity', 'Integridad Referencial', PERSISTENCY_KEY, 'Integridad', '2024/06/09', '2025/06/25')
        .addMoreReferences('https://platzi.com/blog/que-es-ddl-dml-dcl-y-tcl-integridad-referencial/')
    ],
    [Keys.PERSISTENCY_ERD, new Referencia('https://www.lucidchart.com/pages/es/que-es-un-diagrama-entidad-relacion', 'Diagrama Entidad Relación', PERSISTENCY_KEY, 'ERD', '2021/01/16', '2025/01/04')],
    [Keys.PERSISTENCY_NORMALIZATION, new Referencia('https://www.datacamp.com/es/tutorial/normalization-in-sql', 'Normalización', PERSISTENCY_KEY, 'Normalización', '2021/01/16', '2025/02/17')
        .addMoreReferences('https://docs.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description')
    ],
    [Keys.PERSISTENCY_HOW_NORMALIZATION, new Referencia('https://medium.com/@artemkhrenov/understanding-database-normalization-from-1nf-to-bcnf-3893fac16fc9', 'Como Normalizar', PERSISTENCY_KEY, 'Como Normalizar', '2025/12/08')
        .addRelatedItems(Keys.PRINCIPIOS_STUPID, Keys.TESTING_ADVANCED_CHARGE)
    ],
    [Keys.PERSISTENCY_DENORMALIZATION, new Referencia('https://www.datacamp.com/es/tutorial/denormalization', 'Desnormalización', PERSISTENCY_KEY, 'Desnormalización', '2025/02/05', '2026/10/12')],
    [Keys.PERSISTENCY_ACID, new Referencia('https://dosideas.com/noticias/base-de-datos/973-acid-en-las-bases-de-datos', 'Esquema ACID', PERSISTENCY_KEY, 'ACID', '2021/01/16', '2026/01/15')
        .addRelatedItems(Keys.FRAMEWORKS_TRANSACTIONAL_I, Keys.FRAMEWORKS_TRANSACTIONAL_II, Keys.EJECUCION_DEAD_LOCKS)
    ],
    [Keys.PERSISTENCY_CONSTRAINTS, new Referencia('https://www.w3schools.com/sql/sql_constraints.asp', 'Constraints', PERSISTENCY_KEY, 'Constraints', '2023/10/03')],
    [Keys.PERSISTENCY_DB_TYPES, new Referencia('https://www.linkedin.com/posts/brijpandeyji_as-data-architectures-evolve-choosing-the-activity-7234400741543587841-sp_I/', 'Tipos de Bases de Datos', PERSISTENCY_KEY, 'Tipos de DB', '2024/09/12')
        .addRelatedItems(Keys.POO_POO)
    ],
    [Keys.PERSISTENCY_KEY_TYPES, new Referencia('https://agiledata.org/essays/keys.html', 'Tipos de Keys', PERSISTENCY_KEY, 'Tipos de Keys', '2024/10/06')],
    [Keys.PERSISTENCY_DATA_STRUCTURED_DATABASE_SYSTEM, new Referencia('https://www.freecodecamp.org/news/how-to-design-structured-database-systems-using-sql-full-book/', 'Estructurar una DB', PERSISTENCY_KEY, 'Estructurar una DB', '2025/08/21')
        .addRelatedItems(Keys.PEOPLE_DIKW, Keys.NEURO_MARKETING_SEMANTICA_PRAGMATICA, Keys.HARDWARE_UTF8, Keys.META_ESTRUCTURAS_SISTEMAS_COMPLEJOS, Keys.ANALISIS_DATA_DATA_STORING, Keys.META_CARACTERISTICAS_META_DATOS, Keys.META_ESTRUCTURAS_ESTRUCTURAS_DATOS_II, Keys.EJECUCION_BLOCKING_AND_NO_BLOCKING, Keys.ANALISIS_DATA_OLAP_OLTP, Keys.REQUISITOS_REQUIREMENTS_ENGINEERING)
    ]
]);

export const PERSISTENCY_INTERMEDIATE_KEY = 'DB Intermedio'
export const PERSISTENCY_INTERMEDIATE_REF = new Map<string, Referencia>([
    [Keys.PERSISTENCY_INTERMEDIATE_SCHEMAS, new Referencia('https://buttondown.email/jaffray/archive/in-codd-we-trust-or-not', 'Esquema Fisico Vs Esquema Logico', PERSISTENCY_INTERMEDIATE_KEY, 'Esquemas (Schema)', '2024/07/16')],
    [Keys.PERSISTENCY_INTERMEDIATE_SCHEMAS_DESIGN, new Referencia('https://www.databricks.com/es/blog/what-is-database-schema', 'Diseño de Esquemas', PERSISTENCY_INTERMEDIATE_KEY, 'Diseño de Esquemas', '2026/08/07')
        .addMoreReferences('https://www.crunchydata.com/blog/demystifying-schemas-search_path-through-examples')
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_HARD_SOFT_DELETE, new Referencia('https://surajsinghbisht054.medium.com/understanding-soft-delete-and-hard-delete-in-software-development-best-practices-and-importance-539a935d71b5', 'Borrado Fisico Vs Logico', PERSISTENCY_INTERMEDIATE_KEY, 'Hard/Soft Delete', '2024/08/10')
        .addRelatedItems(Keys.PERSISTENCY_CONSTRAINTS)
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_DATA_MODELING, new Referencia('https://towardsdev.com/mastering-data-modeling-a-step-by-step-guide-99dd32bfaa89', 'Modelado de Datos', PERSISTENCY_INTERMEDIATE_KEY, 'Modelado de Datos', '2025/01/23')
        .addRelatedItems(Keys.POO_POO)
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_DB_DESIGN_I, new Referencia('https://dzone.com/articles/what-is-good-database-design', 'Diseño DB I', PERSISTENCY_INTERMEDIATE_KEY, 'Diseño DB I', '2023/11/23')
        .addRelatedItems(Keys.PERSISTENCY_ADVANCED_SCALING_DB)
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_DB_DESIGN_II, new Referencia('https://medium.com/@artemkhrenov/database-design-patterns-the-complete-developers-guide-to-modern-data-architecture-8b4f06e646ce', 'Diseño DB II', PERSISTENCY_INTERMEDIATE_KEY, 'Diseño DB II', '2025/12/08')
        .addRelatedItems(Keys.NUBE_NATIVE, Keys.SYSTEM_DESIGN_SCALING_WRITES, Keys.ANALISIS_STRATEGIC_DESIGN, Keys.PERSISTENCY_ADVANCED_SCALING_DB, Keys.CD_CI_FAILOVER, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRANSACTIONS, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN)
        .addMoreReferences('https://medium.com/@artemkhrenov/database-design-patterns-the-complete-developers-guide-to-modern-data-architecture-c4e891875001')
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_DB_DESIGN_III, new Referencia('https://blog.stackademic.com/database-standards-used-by-leading-internet-companies-the-rules-that-keep-production-databases-490ec8516d4f', 'Diseño DB III', PERSISTENCY_INTERMEDIATE_KEY, 'Diseño DB III', '2026/11/02')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_NAMING_CONVENTION, Keys.PRINCIPIOS_TWICE_ONE, Keys.SYSTEM_DESIGN_CONCEPTS_II, Keys.META_CARACTERISTICAS_META_DATOS, Keys.SYSTEM_DESIGN_SCALING_WRITES, Keys.SYSTEM_DESIGN_DATABASE_WITHOUT_LOGIC, Keys.VERSIONAMIENTO_DATABASE_VERSION_CONTROL, Keys.VERSIONAMIENTO_EVOLUTION_SCHEMA_AND_SCHEMA_REGISTRY, Keys.CONOCIMIENTOS_EMPIRICOS_BREAKING_PRODUCTION_LESSONS)
        .addMoreReferences('https://medium.com/javarevisited/how-i-design-database-schemas-as-a-senior-developer-for-better-results-ae5cf17e575d')
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_COMMON_TABLE_EXPRESSION, new Referencia('https://learnsql.com/blog/what-is-common-table-expression/', 'Common Table Expression', PERSISTENCY_INTERMEDIATE_KEY, 'CTE', '2025/01/04')
        .addRelatedItems(Keys.EJECUCION_RECURSIVIDAD)
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_ADVANCED_SQL_ORDER_EXECUTION, new Referencia('https://matam-kirankumar.medium.com/sql-query-order-of-execution-37001da1462', 'Orden de Ejecución', PERSISTENCY_INTERMEDIATE_KEY, 'Orden de Ejecución', '2023/08/13')],
    [Keys.PERSISTENCY_INTERMEDIATE_INDICES, new Referencia('https://www.adesso.es/es/noticias/blog/indices-de-bases-de-datos-la-clave-para-la-optimizacion-del-rendimiento.jsp', 'Indices & Indices compuestos/parciales', PERSISTENCY_INTERMEDIATE_KEY, 'Indices', '2021/12/16', '2026/05/26')
        .addRelatedItems(Keys.META_ESTRUCTURAS_ESTRUCTURAS_DATOS_II, Keys.PERSISTENCY_INTERMEDIATE_ADVANCED_SARGEABLE)
        .addMoreReferences('https://use-the-index-luke.com/es/sql/where/%C3%ADndices-parciales', 'https://medium.com/@anas-issath/83f4939a8441')
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_ADVANCED_SARGEABLE, new Referencia('https://dev.to/kanani_nirav/secret-to-optimizing-sql-queries-understand-the-sql-execution-order-28m1', 'Consultas SARGEABLE', PERSISTENCY_INTERMEDIATE_KEY, 'SARGEABLE', '2023/08/14')],
    [Keys.PERSISTENCY_INTERMEDIATE_OPTIMIZE_SLOW_QUERIES_I, new Referencia('https://blog.stackademic.com/sql-query-optimization-how-i-reduced-query-time-from-3-seconds-to-50ms-e1d1dccd890d', 'Optimización de consultas I', PERSISTENCY_INTERMEDIATE_KEY, 'Optimización I', '2024/06/09', '2026/05/26')],
    [Keys.PERSISTENCY_INTERMEDIATE_OPTIMIZE_SLOW_QUERIES_II, new Referencia('https://darren-tan0512.medium.com/sql-best-practices-hard-learned-lessons-from-my-years-as-a-software-engineer-1d50f6ea54b7', 'Optimización de consultas II', PERSISTENCY_INTERMEDIATE_KEY, 'Optimización II', '2025/12/21', '2026/05/26')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_DEBUGGING, Keys.OBSERVABILIDAD_OBSERVABILITY)
        .addMoreReferences('https://medium.com/@kotiavula6/this-sql-question-exposes-fake-senior-developers-most-people-get-it-wrong-ce8a6a94952d')
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_OPTIMIZE_SLOW_QUERIES_III, new Referencia('https://tanelpoder.com/posts/reasons-why-select-star-is-bad-for-sql-performance/', 'Optimización de consultas III', PERSISTENCY_INTERMEDIATE_KEY, 'Optimización III', '2026/05/26')
        .addRelatedItems(Keys.ANALISIS_PROJECTIONS)
        .addMoreReferences('https://medium.com/@hnasr/how-slow-is-select-8d4308ca1f0c', 'https://www.thoughtspot.com/data-trends/data-modeling/optimizing-sql-queries', 'https://www.datacamp.com/blog/sql-query-optimization')
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_ORM, new Referencia('https://aws.amazon.com/es/what-is/object-relational-mapping/', 'Mapeo Objeto-Relacional (ORM)', PERSISTENCY_INTERMEDIATE_KEY, 'ORM', '2021/01/28', '2026/05/23')
        .addRelatedItems(Keys.POO_POO)
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_N_1_SELECTS, new Referencia('https://stackoverflow.com/questions/97197/what-is-the-n1-selects-problem-in-orm-object-relational-mapping', 'N + 1 Problem', PERSISTENCY_INTERMEDIATE_KEY, 'N + 1', '2021/12/06', '2026/02/21')
        .addMoreReferences('https://medium.com/lets-code-future/i-reduced-our-api-response-time-from-3s-to-80ms-with-one-java-change-0f7938e28bb7')
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_DATA_BASE_OBJECTS, new Referencia('https://www.geeksforgeeks.org/dbms/database-objects-in-dbms/', 'Database Objects', PERSISTENCY_INTERMEDIATE_KEY, 'Database Objects', '2025/06/24')
        .addRelatedItems(Keys.PARADIGMAS_IMPERATIVO)
        .addMoreReferences('https://medium.com/@madu.sharadika/stored-procedures-views-and-triggers-in-sql-3845708d0ee7')
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_SQL_NO_SQL, new Referencia('https://medium.com/@eugeniomendoza/c%C3%B3mo-saber-si-necesitas-una-base-de-datos-nosql-b6cfd5bb7d9b', 'SQL ó NoSql', PERSISTENCY_INTERMEDIATE_KEY, 'SQL ó NoSql', '2022/07/04', '2024/06/06')],
    [Keys.PERSISTENCY_INTERMEDIATE_CHOOSE_DB, new Referencia('https://medium.com/@akovtun/the-five-questions-to-pick-a-database-a-decision-tree-for-sql-nosql-cache-and-search-f62facca7566', 'Como escoger una DB', PERSISTENCY_INTERMEDIATE_KEY, 'Escoger una DB', '2026/08/15')
        .addRelatedItems(Keys.PERSISTENCY_DB_TYPES, Keys.META_CARACTERISTICAS_CACHE, Keys.PERSISTENCY_ACID, Keys.PERSISTENCY_ADVANCED_BASE, Keys.PERSISTENCY_ADVANCED_CONSISTENCY_EVENTUAL)
        .addMoreReferences('https://levelup.gitconnected.com/the-only-database-mental-model-you-need-and-where-to-actually-study-each-piece-aa07f1e0c0be')
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_CONNECTION_POOL, new Referencia('https://medium.com/@artemkhrenov/connection-pooling-patterns-optimizing-database-connections-for-scalable-applications-159e78281389', 'Pool de conexiones', PERSISTENCY_INTERMEDIATE_KEY, 'Connection pool', '2026/10/05')
        .addRelatedItems(Keys.FRAMEWORKS_SPRING_JPA_RELATIONS, Keys.PERSISTENCY_ADVANCED_UNKNOWN_PROBLEMS_I, Keys.PERSISTENCY_CRUD, Keys.SYSTEM_DESIGN_FAILS_I)
    ],
    [Keys.PERSISTENCY_INTERMEDIATE_PAGINATION, new Referencia('https://medium.com/womenintechnology/offset-keyset-or-cursor-how-to-choose-a-pagination-method-bdb68b7932e1', 'Paginación', PERSISTENCY_INTERMEDIATE_KEY, 'Paginación', '2026/12/17')
        .addRelatedItems(Keys.APIS_STANDARS)
        .addMoreReferences('https://www.linkedin.com/posts/6-types-of-api-pagination-and-why-page-10000-share-7536476266644971520-ajo_/')
    ]
]);

export const PERSISTENCY_ADVANCED_KEY = 'DB Avanzado'
export const PERSISTENCY_ADVANCED_REF = new Map<string, Referencia>([
    [Keys.PERSISTENCY_ADVANCED_NO_SQL, new Referencia('https://pandorafms.com/blog/es/bases-de-datos-nosql/', 'Bases de Datos NO SQL', PERSISTENCY_ADVANCED_KEY, 'NoSQL', '2021/01/16', '2025/06/27')],
    [Keys.PERSISTENCY_ADVANCED_NO_SQL_TYPES, new Referencia('https://www.instaclustr.com/education/nosql-database/nosql-databases-types-use-cases-and-8-databases-to-try/', 'Tipos de DB No SQL', PERSISTENCY_ADVANCED_KEY, 'Tipos NoSQL', '2021/04/04', '2025/08/23')
        .addRelatedItems(Keys.NUBE_CAP_TEOREMA)
        .addMoreReferences('https://www.mongodb.com/es/resources/basics/databases/nosql-explained', 'https://docs.aws.amazon.com/whitepapers/latest/choosing-an-aws-nosql-database/types-of-nosql-databases.html')
    ],
    [Keys.PERSISTENCY_ADVANCED_CONSISTENCY, new Referencia('https://www.scylladb.com/glossary/consistency-models/', 'Consistencia', PERSISTENCY_ADVANCED_KEY, 'Consistencia', '2021/07/19', '2025/03/13')
        .addRelatedItems(Keys.NUBE_CAP_TEOREMA)
        .addMoreReferences('https://medium.com/@gabanox/consistencia-eventual-en-s3-6ba5b2ecd721')
    ],
    [Keys.PERSISTENCY_ADVANCED_BOYCE_CODD, new Referencia('https://normalizacionunit4.blogspot.com/2019/05/46-forma-normal-boyce-codd.html', 'Boyce-Codd', PERSISTENCY_ADVANCED_KEY, 'Boyce-Codd', '2022/01/23', '2026/06/20')
        .addRelatedItems(Keys.PERSISTENCY_NORMALIZATION, Keys.PERSISTENCY_HOW_NORMALIZATION)
    ],
    [Keys.PERSISTENCY_ADVANCED_NEW_SQL, new Referencia('https://www.baeldung.com/sql/database-newsql-intro', 'NewSQL', PERSISTENCY_ADVANCED_KEY, 'NewSQL', '2025/06/26')
        .addRelatedItems(Keys.ANALISIS_DATA_OLAP_OLTP, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.HARDWARE_ESCALAMIENTO, Keys.NUBE_PACELC)
        .addMoreReferences('https://www.linkedin.com/pulse/bases-de-datos-sql-vs-nosql-newsql-jos%C3%A9-tello-villalobos/')
    ],
    [Keys.PERSISTENCY_ADVANCED_DATABSE_LOCKING, new Referencia('https://www.linkedin.com/posts/8-types-of-database-locks-and-when-each-share-7533623958294753280-S292/', 'Tipos de Bloqueo', PERSISTENCY_ADVANCED_KEY, 'Tipos de Bloqueo', '2026/12/23')
        .addRelatedItems(Keys.EJECUCION_DEAD_LOCKS, Keys.FRAMEWORKS_TRANSACTIONAL_I, Keys.FRAMEWORKS_TRANSACTIONAL_II, Keys.ANALISIS_DATA_OLAP_OLTP, Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM, Keys.VERSIONAMIENTO_DATABASE_VERSION_CONTROL, Keys.PERSISTENCY_DQL_DDL_DML_DCL_TCL)
    ],
    [Keys.PERSISTENCY_ADVANCED_LOCKING, new Referencia('https://vladmihalcea.com/optimistic-vs-pessimistic-locking/', 'Bloqueo Optimista & Pesimista', PERSISTENCY_ADVANCED_KEY, 'Optimista & Pesimista', '2024/06/17')
        .addRelatedItems(Keys.EJECUCION_DEAD_LOCKS, Keys.FRAMEWORKS_TRANSACTIONAL_I, Keys.FRAMEWORKS_TRANSACTIONAL_II)
        .addMoreReferences('https://www.baeldung.com/jpa-optimistic-locking', 'https://www.baeldung.com/jpa-pessimistic-locking')
    ],
    [Keys.PERSISTENCY_ADVANCED_MVCC, new Referencia('https://www.theserverside.com/blog/Coffee-Talk-Java-News-Stories-and-Opinions/What-is-MVCC-How-does-Multiversion-Concurrencty-Control-work', 'Control de Concurrencia Multiversion', PERSISTENCY_ADVANCED_KEY, 'Control de Concurrencia', '2023/10/09')],
    [Keys.PERSISTENCY_ADVANCED_BASE, new Referencia('https://phoenixnap.com/kb/acid-vs-base', 'BASE', PERSISTENCY_ADVANCED_KEY, 'BASE', '2023/12/04')],
    [Keys.PERSISTENCY_ADVANCED_SCALING_DB, new Referencia('https://blog.bytebytego.com/p/ep114-7-must-know-strategies-to-scale', 'Estrategias para escalar una BD', PERSISTENCY_ADVANCED_KEY, '¿ Como escalar una BD ?', '2024/06/07', '2025/08/31')
        .addRelatedItems(Keys.HARDWARE_ESCALAMIENTO)
        .addMoreReferences('https://medium.com/@himanshusingour7/why-scaling-a-database-is-harder-than-scaling-a-server-9f83779c2deb')
    ],
    [Keys.PERSISTENCY_ADVANCED_WAL, new Referencia('https://medium.com/@vinciabhinav7/write-ahead-logs-but-why-494c3efd722d', 'Registros de escritura anticipada (WAL)', PERSISTENCY_ADVANCED_KEY, 'WAL', '2024/06/15')
        .addRelatedItems(Keys.META_CARACTERISTICAS_META_DATOS, Keys.PERSISTENCY_DBMS)
    ],
    [Keys.PERSISTENCY_ADVANCED_UNLOGGED_TABLES, new Referencia('https://www.crunchydata.com/blog/postgresl-unlogged-tables', 'Unlogged tables (No WAL)', PERSISTENCY_ADVANCED_KEY, 'Unlogged tables', '2026/07/10')
        .addRelatedItems(Keys.ANALISIS_DATA_ETL_ELT)
    ],
    [Keys.PERSISTENCY_ADVANCED_UNKNOWN_PROBLEMS_I, new Referencia('https://rakyll.medium.com/things-i-wished-more-developers-knew-about-databases-2d0178464f78', 'Problemas desconocidos de una BD', PERSISTENCY_ADVANCED_KEY, 'Problemas desconocidos I', '2024/10/06')
        .addRelatedItems(Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS)
    ],
    [Keys.PERSISTENCY_ADVANCED_UNKNOWN_PROBLEMS_II, new Referencia('https://medium.com/@vndpal/10-popular-database-practices-that-do-more-harm-than-good-9e3372f90a25/', 'Problemas & buenas practicas', PERSISTENCY_ADVANCED_KEY, 'Problemas desconocidos II', '2026/10/12')
        .addRelatedItems(Keys.PERSISTENCY_CONSTRAINTS, Keys.SYSTEM_DESIGN_DATABASE_WITHOUT_LOGIC, Keys.SYSTEM_DESIGN_QUEUES, Keys.VERSIONAMIENTO_DATABASE_VERSION_CONTROL, Keys.BUENAS_PRACTICAS_NAMING_CONVENTION)
    ],
    [Keys.PERSISTENCY_ADVANCED_PARTITIONING, new Referencia('https://medium.com/@imnazimuddinasif/a-practical-overview-of-database-partitioning-59e8e318142b', 'Particiones', PERSISTENCY_ADVANCED_KEY, 'Particiones', '2024/10/07')],
    [Keys.PERSISTENCY_ADVANCED_CONSISTENCY_EVENTUAL, new Referencia('https://newsletter.systemdesigncodex.com/p/eventual-consistency-is-tricky', 'Consistencia Eventual', PERSISTENCY_ADVANCED_KEY, 'Consistencia Eventual', '2024/10/27')],
    [Keys.PERSISTENCY_ADVANCED_SQL_ENGINE_ANATOMY, new Referencia('https://www.dolthub.com/blog/2025-04-25-sql-engine-anatomy/', 'Anatomia de un motor SQL', PERSISTENCY_ADVANCED_KEY, 'Motores SQL', '2025/07/28')
        .addRelatedItems(Keys.EJECUCION_RECURSIVIDAD, Keys.META_ESTRUCTURAS_SCOPE)
    ],
    [Keys.PERSISTENCY_ADVANCED_UPSERT, new Referencia('https://www.cockroachlabs.com/blog/sql-upsert/', 'Upsert', PERSISTENCY_ADVANCED_KEY, 'Upsert', '2025/12/21')],
    [Keys.PERSISTENCY_ADVANCED_DMS, new Referencia('https://aws.amazon.com/es/dms/', 'Database Migration Service', PERSISTENCY_ADVANCED_KEY, 'DMS', '2026/06/12')
        .addRelatedItems(Keys.ANALISIS_DATA_CHANGE_DATA_CAPTURE)
    ],
    [Keys.PERSISTENCY_ADVANCED_MIGRATIONS, new Referencia('https://medium.com/@jaredhatfield/database-migration-patterns-6b5ede23d06e', 'Patrones de Migración', PERSISTENCY_ADVANCED_KEY, 'Patrones Migración', '2026/01/02')
        .addRelatedItems(Keys.TESTING_ADVANCED_PERFORMANCE, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRANSACTIONS, Keys.ANALISIS_DATA_CHANGE_DATA_CAPTURE, Keys.ANALISIS_DATA_GOLDEN_RECORD, Keys.PATRONES_ADVANCED_STRANGLER_FIG, Keys.MICROSERVICES_ADVANCED_SPLIT_BRAIN)
        .addMoreReferences('https://medium.com/@adkomyagin/validating-data-like-a-pro-post-migration-integrity-d06300d6bfb8')
    ],
    [Keys.PERSISTENCY_ADVANCED_LEDGER_DATABASE, new Referencia('https://www.techtarget.com/searchcio/definition/ledger-database', 'Ledger database', PERSISTENCY_ADVANCED_KEY, 'Ledger Database', '2026/01/28', '2026/09/05')
        .addRelatedItems(Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRANSACTIONS, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.POO_INMUTABILITY, Keys.EJECUCION_BLOCKING_AND_NO_BLOCKING)
        .addMoreReferences('https://learn.microsoft.com/en-us/sql/relational-databases/security/ledger/ledger-append-only-ledger-tables?view=sql-server-ver17', 'https://www.linkedin.com/posts/bhupesh-k-185327366_fintech-backend-systemdesign-share-7494375092651450368-MDou/')
    ],
    [Keys.PERSISTENCY_ADVANCED_LONG_TRANSACTIONS, new Referencia('https://www.linkedin.com/pulse/long-running-transactions-financial-systems-mario-kresnadi/', 'Transacciones largas & performance', PERSISTENCY_ADVANCED_KEY, 'Transacciones largas', '2026/03/01')
        .addRelatedItems(Keys.OBSERVABILIDAD_MONITORING_AND_ALERTS, Keys.NUBE_PACELC, Keys.PATRONES_ADVANCED_SAGA, Keys.PEOPLE_POST_MORTEM)
    ],
    [Keys.PERSISTENCY_ADVANCED_VERTICAL_PARTITIONING_AND_LOOK_UP_TABLE, new Referencia('https://algomaster.io/learn/system-design/vertical-partitioning', 'Particionamiento Vertical Vs Lookup tables', PERSISTENCY_ADVANCED_KEY, 'Lookup tables', '2026/04/02')
        .addRelatedItems(Keys.HARDWARE_ESCALAMIENTO, Keys.VERSIONAMIENTO_DATABASE_VERSION_CONTROL)
        .addMoreReferences('https://oracle-base.com/articles/misc/one-true-lookup-tables-otlt')
    ]
]);

export const UML_KEY = 'UML';
export const UML_REF = new Map<string, Referencia>([
    [Keys.UML_DIAGRAMS, new Referencia('https://diagramasuml.com/', 'Lenguaje Unificado de Modelado', UML_KEY, '¿ Que es UML ?', '2021/01/16', '2026/01/28')],
    [Keys.UML_CLASES, new Referencia('https://diagramasuml.com/diagrama-de-clases/', 'Diagrama de clases', UML_KEY, 'De Clases', '2021/02/15', '2025/04/28')
        .addRelatedItems(Keys.POO_POO, Keys.POO_COMPOSICION)
    ],
    [Keys.UML_COMPONENTES, new Referencia('https://diagramasuml.com/componentes/', 'Diagrama de componentes', UML_KEY, 'De Componentes', '2021/02/15')],
    [Keys.UML_DESPLIEGUE, new Referencia('https://diagramasuml.com/despliegue/', 'Diagrama de despliegue', UML_KEY, 'De Despliegue', '2021/02/15')],
    [Keys.UML_USE_CASES, new Referencia('https://diagramasuml.com/casos-de-uso/', 'Diagrama de casos de uso', UML_KEY, 'Casos de Uso', '2021/02/15')],
    [Keys.UML_SECUENCIA, new Referencia('https://diagramasuml.com/secuencia/', 'Diagrama de secuencia', UML_KEY, 'De Secuencia', '2021/02/15')],
    [Keys.UML_ACTIVIDADES, new Referencia('https://diagramasuml.com/actividades/', 'Diagrama de actividades', UML_KEY, 'De Actividades', '2021/02/15')],
    [Keys.UML_PAQUETES, new Referencia('https://diagramasuml.com/paquetes/', 'Diagrama de paquetes', UML_KEY, 'De Paquetes', '2021/06/06')],
    [Keys.UML_STATES, new Referencia('https://diagramasuml.com/estados/', 'Diagrama de estados', UML_KEY, 'De Estados', '2021/06/06')],
    [Keys.UML_4_1_VISTA, new Referencia('https://es.wikipedia.org/wiki/Modelo_de_Vistas_de_Arquitectura_4%2B1', 'Modelo 4+1 vistas', UML_KEY, '4+1 Vistas', '2021/02/21', '2025/07/10')],
    [Keys.UML_TYPES, new Referencia('https://www.microsoft.com/es-co/microsoft-365/business-insights-ideas/resources/guide-to-uml-diagramming-and-database-modeling', 'Tipos de Diagramas', UML_KEY, 'Tipos de Diagramas', '2023/01/23')],
    [Keys.UML_MODEL_C4, new Referencia('https://towardsdev.com/how-to-visualize-your-system-architecture-using-the-c4-model-247bd718e914', 'Modelo C4', UML_KEY, 'Model C4', '2024/04/28')]
]);

export const VERSIONAMIENTO_KEY = 'Versionamiento';
export const VERSIONAMIENTO_REF = new Map<string, Referencia>([
    [Keys.VERSIONAMIENTO_MANAGEMENT_VERSIONS, new Referencia('https://david-estevez.gitbooks.io/the-git-the-bad-and-the-ugly/content/es/control-de-versiones.html', 'Gestor de versiones', VERSIONAMIENTO_KEY, 'Gestor de Versiones', '2021/01/10', '2025/04/10')
        .addRelatedItems(Keys.GIT_STRUCTURE_AND_CONCEPTS)
    ],
    [Keys.VERSIONAMIENTO_MANAGEMENT_DEPENDENCIES, new Referencia('https://www.qodo.ai/glossary/software-dependency-management/', 'Gestores de dependencias', VERSIONAMIENTO_KEY, 'Gestores de dependencias', '2021/02/11', '2025/10/15')
        .addMoreReferences('https://www.hongkiat.com/blog/manage-dependencies-tools-webdev/')
    ],
    [Keys.VERSIONAMIENTO_GRADLEW_VS_MAVEN, new Referencia('https://www.chakray.com/es/gradle-vs-maven-definiciones-diferencias/', 'Gradle VS Maven', VERSIONAMIENTO_KEY, 'Gradle VS Maven', '2021/02/11')],
    [Keys.VERSIONAMIENTO_VERSIONAMIENTO, new Referencia('https://www.linkedin.com/posts/alexxubyte_systemdesign-coding-interviewtips-activity-7366133616688414722-wAeu/', 'Manejo de versiones', VERSIONAMIENTO_KEY, 'Versionamiento', '2021/02/21', '2025/08/27')
        .addRelatedItems(Keys.APIS_API_GOVERNANCE, Keys.APIS_MADURITY, Keys.APIS_URI, Keys.APIS_REST_FULL)
        .addMoreReferences('https://medium.com/@gaddamnaveen192/api-versioning-in-spring-boot-all-4-types-explained-with-examples-and-best-practices-9619e41d2b9e')
    ],
    [Keys.VERSIONAMIENTO_LICENSES, new Referencia('https://snyk.io/articles/open-source-licenses/', 'Tipos de licencias open source', VERSIONAMIENTO_KEY, 'Licencias Open Source', '2021/11/05', '2025/02/13')
        .addMoreReferences('https://www.bbvaapimarket.com/es/mundo-api/las-5-licencias-de-software-libre-mas-importantes-que-todo-desarrollador-debe-conocer/')
    ],
    [Keys.VERSIONAMIENTO_DOCUMENTATION, new Referencia('https://shopify.engineering/good-documentation-productivity', 'Documentación & Productividad', VERSIONAMIENTO_KEY, 'Documentacion', '2023/01/20')],
    [Keys.VERSIONAMIENTO_LICENSES_AND_DATA, new Referencia('https://medium.com/@torgo/whats-the-deal-with-open-source-open-data-and-open-standards-licenses-d769d8e30dc0', 'Licencias y Datos abiertos', VERSIONAMIENTO_KEY, 'Licencias & Datos', '2023/08/17')],
    [Keys.VERSIONAMIENTO_DEPENDENCIES_ORDER, new Referencia('https://www.baeldung.com/maven-dependencies-order', 'Orden de Dependencias', VERSIONAMIENTO_KEY, 'Orden', '2024/08/04')
        .addRelatedItems(Keys.META_ESTRUCTURAS_ESTRUCTURAS_DATOS_II)
    ],
    [Keys.VERSIONAMIENTO_BACKWARD_AND_BREAKING_CHANGES, new Referencia('https://github.com/kedro-org/kedro/wiki/Backwards-compatibility-and-breaking-changes', 'Retro compatibilidad y Breaking changes', VERSIONAMIENTO_KEY, 'Cambios y compatibilidad', '2024/05/19')
        .addRelatedItems(Keys.LEYES_HYRUM, Keys.META_ESTRUCTURAS_DEPRECATION)
    ],
    [Keys.VERSIONAMIENTO_DOCUMENT_ARQUITECTURE, new Referencia('https://lucamezzalira.medium.com/how-to-document-software-architecture-techniques-and-best-practices-2556b1915850', 'Documentación & Arquitectura', VERSIONAMIENTO_KEY, 'Docs & Arquitectura', '2024/12/01')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_DDD)
    ],
    [Keys.VERSIONAMIENTO_BOM, new Referencia('https://www.baeldung.com/spring-maven-bom', 'Gestion de dependencias con BOM', VERSIONAMIENTO_KEY, 'BOM', '2025/04/10')
        .addRelatedItems(Keys.POO_HERENCIA)
    ],
    [Keys.VERSIONAMIENTO_EVOLUTION_SCHEMA_AND_SCHEMA_REGISTRY, new Referencia('https://estuary.dev/blog/real-time-schema-evolution/', 'Evolución de esquemas (schemas)', VERSIONAMIENTO_KEY, 'Evolución de esquemas', '2025/10/14')
        .addRelatedItems(Keys.SYSTEM_DESIGN_QUEUES, Keys.ANALISIS_DATA_BATCH_VS_STREAM, Keys.LEYES_LEHMAN, Keys.TESTING_CONTRACT_TESTING, Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION)
        .addMoreReferences('https://docs.solace.com/Schema-Registry/schema-registry-best-practices.htm')
    ],
    [Keys.VERSIONAMIENTO_CHANGELOG, new Referencia('https://keepachangelog.com/es-ES/1.1.0/', 'Changelog', VERSIONAMIENTO_KEY, 'Changelog', '2026/01/02', '2026/01/02')
        .addRelatedItems(Keys.CD_CI_DEPLOYMENT_PATTERNS, Keys.GIT_COMMITS_PRACTICES)
        .addMoreReferences('https://github.com/olivierlacan/keep-a-changelog/blob/main/CHANGELOG.md')
    ],
    [Keys.VERSIONAMIENTO_DATABASE_VERSION_CONTROL, new Referencia('https://blog.codinghorror.com/get-your-database-under-version-control/', 'Database version control', VERSIONAMIENTO_KEY, 'DB version control', '2026/04/01')
        .addRelatedItems(Keys.CD_CI_DEPLOYMENT_PATTERNS, Keys.GIT_COMMITS_PRACTICES, Keys.TESTING_ADVANCED_ENVIRONMENT)
        .addMoreReferences('https://medium.com/but-it-works-on-my-machine/flyway-vs-liquibase-with-spring-boot-which-one-to-choose-e4a410e3d365')
    ],
    [Keys.VERSIONAMIENTO_RELEASE_DEPLOY, new Referencia('https://medium.com/cloud-native-daily/deploying-vs-releasing-understanding-the-difference-473d04abbd2c', 'Deploy & Release', VERSIONAMIENTO_KEY, 'Deploy & Release', '2026/08/17')
        .addRelatedItems(Keys.CD_CI_DEPLOYMENT_PATTERNS, Keys.CD_CI_ROLLING_DEPLOYMENT, Keys.NUBE_PROVISIONING, Keys.CD_CI_IAS_CODE, Keys.CD_CI_CI_CD, Keys.TESTING_QUALITY_ASSURANCE, Keys.CONOCIMIENTOS_EMPIRICOS_BREAKING_PRODUCTION_LESSONS, Keys.EJECUCION_FEATURE_FLAGS, Keys.OBSERVABILIDAD_OBSERVABILITY)
        .addMoreReferences('https://www.bmc.com/blogs/software-deployment-vs-release/')
    ]
]);

export const HARDWARE_KEY = 'Hardware';
export const HARDWARE_REF = new Map<string, Referencia>([
    [Keys.HARDWARE_VIRTUALIZACION, new Referencia('https://www.redhat.com/es/topics/virtualization/what-is-a-virtual-machine', 'Virtualización', HARDWARE_KEY, 'Virtualizacion', '2021/12/03')],
    [Keys.HARDWARE_CLI, new Referencia('https://www.computerweekly.com/es/definicion/Interfaz-de-linea-de-comandos-o-CLI', 'Interfaz de Linea de Comandos', HARDWARE_KEY, 'CLI', '2021/09/11', '2024/06/11')],
    [Keys.HARDWARE_ESCALAMIENTO, new Referencia('https://www.oscarblancarteblog.com/2017/03/07/escalabilidad-horizontal-y-vertical/', 'Escalamiento de un sistema', HARDWARE_KEY, 'Escalamiento', '2021/01/16', '2026/09/12')
        .addMoreReferences('https://koder.ai/es/blog/por-que-escalado-horizontal-mas-dificil-que-vertical')
    ],
    [Keys.HARDWARE_NUBE_VS_VIRTUALIZACION, new Referencia('https://www.redhat.com/es/topics/cloud-computing/cloud-vs-virtualization', 'Nube VS Virtualizacion', HARDWARE_KEY, 'Nube VS VM', '2021/12/04')],
    [Keys.HARDWARE_RENDERING, new Referencia('https://www.freecodecamp.org/news/what-exactly-is-client-side-rendering-and-hows-it-different-from-server-side-rendering-bd5c786b340d/', 'Server-side VS client-side rendering', HARDWARE_KEY, 'Rendering', '2021/12/04')],
    [Keys.HARDWARE_MODEL_OSI, new Referencia('https://www.cloudflare.com/es-es/learning/ddos/glossary/open-systems-interconnection-model-osi/', 'Modelo OSI', HARDWARE_KEY, 'Modelo OSI', '2022/04/17', '2025/04/23')
        .addRelatedItems(Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION)
    ],
    [Keys.HARDWARE_ROUTING_MESSAGES, new Referencia('https://www.redhat.com/es/blog/architectural-messaging-patterns', 'Enrutamiento de Mensajes', HARDWARE_KEY, 'Routing', '2025/09/15')
        .addRelatedItems(Keys.NUBE_LATENCY, Keys.PATRONES_ADVANCED_MESSAGING, Keys.SECURITY_CIBER_SECURITY)
        .addMoreReferences('https://www.baeldung.com/cs/multicast-vs-broadcast-anycast-unicast')
    ],
    [Keys.HARDWARE_VIRTUAL_MACHINES_VS_CONTAINERS, new Referencia('https://cloudnativeislamabad.hashnode.dev/virtualization-vs-containerization', 'Maquinas Virtuales VS Contenedores', HARDWARE_KEY, 'VM VS Contenedores', '2022/09/12')],
    [Keys.HARDWARE_FALSE_SHARING, new Referencia('https://www.easytechjunkie.com/what-is-false-sharing.htm', 'False Sharing', HARDWARE_KEY, 'False Sharing', '2022/12/29')],
    [Keys.HARDWARE_PROTOCOLS, new Referencia('https://www.solarwinds.com/resources/it-glossary/network-protocols', 'Network Protocols', HARDWARE_KEY, 'Network Protocols', '2024/06/11')],
    [Keys.HARDWARE_OPERATIVE_SYSTEM, new Referencia('https://medium.com/@oyebisijemil_41110/why-understanding-operating-systems-is-important-for-every-back-end-distributed-systems-engineers-fc8412af4c6c', 'Sistema Operativo', HARDWARE_KEY, 'Sistema Operativo', '2024/06/30')],
    [Keys.HARDWARE_UTF8, new Referencia('https://medium.com/@dmosyan/utf-8-and-the-problem-that-it-solves-a294aed2aa20', 'UTF-8', HARDWARE_KEY, 'UTF-8', '2024/08/24')
        .addRelatedItems(Keys.VERSIONAMIENTO_BACKWARD_AND_BREAKING_CHANGES, Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION)
    ],
    [Keys.HARDWARE_CLEAN_CODE_PERFORMANCE, new Referencia('https://www.computerenhance.com/p/clean-code-horrible-performance', 'Clean Code, peor Performance ?', HARDWARE_KEY, 'Clean Code & Performance', '2024/11/03')
        .addRelatedItems(Keys.PRINCIPIOS_SOLID, Keys.CALIDAD_CLEAN_CODE, Keys.AGILES_MANIFEST_AGIL)
        .addMoreReferences('https://hovinen.me/blog/2024/04/08/clean-code-horrible-performance-so-what/', 'https://pvs-studio.com/en/blog/posts/1157/')
    ],
    [Keys.HARDWARE_DATA_CENTERS, new Referencia('https://www.ionos.es/digitalguide/servidores/know-how/sistemas-de-evaluacion-para-data-centers/', 'Data Centers', HARDWARE_KEY, 'Data Centers', '2025/05/27')
        .addRelatedItems(Keys.NUBE_DISPONIBILITY, Keys.NUBE_NATIVE, Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE)
        .addMoreReferences('https://www.tuvsud.com/en-us/industries/infrastructure-and-rail/infrastructure/data-center-infrastructure-services', 'https://www.techtarget.com/searchdatacenter/definition/Uptime-data-center-tier-standards')
    ],
    [Keys.HARDWARE_LAWS_SCALABILITY, new Referencia('https://shahbhat.medium.com/applying-laws-of-scalability-to-technology-and-people-5884b4b4b04', 'Leyes de escalabilidad', HARDWARE_KEY, 'Leyes de escalabilidad', '2025/09/08')
        .addRelatedItems(Keys.META_ESTRUCTURAS_QUEUES, Keys.AGILES_ESTIMATION_LAWS, Keys.LEYES_AMDAHL, Keys.LEYES_BROOKS, Keys.LEYES_LITTLE, Keys.LEYES_CONWAY, Keys.LEYES_MOORE_AND_WIRTH, Keys.AGILES_ESTIMATION_LAWS)
    ],
    [Keys.HARDWARE_IO_BOUND_CPU_BOUND, new Referencia('https://www.baeldung.com/cs/cpu-io-bound', 'I/O Bound & CPU Bound', HARDWARE_KEY, 'I/O Bound & CPU Bound', '2026/03/02')
        .addRelatedItems(Keys.EJECUCION_BLOCKING_AND_NO_BLOCKING, Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM)
        .addMoreReferences('https://ashdaily.co.uk/blog/post0011/')
    ],
    [Keys.HARDWARE_DEGRADATION, new Referencia('https://www.techtarget.com/searchitoperations/definition/server-hardware-degradation', 'Degradación', HARDWARE_KEY, 'Degradación', '2026/07/26')
        .addRelatedItems(Keys.TESTING_ADVANCED_PERFORMANCE, Keys.EJECUCION_PREMATURE_OPTIMIZATION, Keys.TESTING_ADVANCED_CHARGE, Keys.CONTENEDORES_CONTAINERS, Keys.CD_CI_MONITORING)
    ]
]);

export const WEB_KEY = 'Web';
export const WEB_REF = new Map<string, Referencia>([
    [Keys.WEB_SPA, new Referencia('https://desarrolloweb.com/articulos/que-es-una-spa.html', 'Single Page Aplication', WEB_KEY, 'SPA', '2021/03/27')],
    [Keys.WEB_PWA, new Referencia('https://www.iebschool.com/blog/progressive-web-apps-analitica-usabilidad/', 'Progressive Web App', WEB_KEY, 'PWA', '2021/03/27')],
    [Keys.WEB_SEO, new Referencia('https://www.40defiebre.com/guia-seo/que-es-seo-por-que-necesito', 'Search Engine Optimization', WEB_KEY, 'SEO', '2021/03/27')],
    [Keys.WEB_SPACE, new Referencia('https://heyjaime.com/blog/espacio-negativo/', 'El uso del espacio para diseñar', WEB_KEY, 'Espacio Negativo', '2021/03/27', '2024/12/13')],
    [Keys.WEB_DISEÑO, new Referencia('https://seocom.agency/es/blog/diseno-grafico-web/', 'Diseño grafico', WEB_KEY, 'Diseño Grafico', '2021/03/27', '2026/03/23')
        .addMoreReferences('https://www.somoscafeina.com/articles/que-es-el-look-and-feel-de-un-sitio-web-y-por-que-es-importante')
    ],
    [Keys.WEB_USER_INTERFACE, new Referencia('https://pensamientodigital.wordpress.com/diseno-de-interfases-de-usuario/', 'Interfaces de usuario', WEB_KEY, 'UI', '2021/09/26')],
    [Keys.WEB_USER_XPERIENCE, new Referencia('https://www.coursera.org/articles/ui-vs-ux-design', 'Experiencia de usuario', WEB_KEY, 'UX', '2021/11/21', '2026/12/10')
        .addRelatedItems(Keys.REQUISITOS_QUALITY, Keys.NEURO_MARKETING_BUYER_PERSON, Keys.ANALISIS_OPINIONATED_NO)
        .addMoreReferences('https://lawsofux.com/es/')
    ],
    [Keys.WEB_LOGOS, new Referencia('https://franciscotorreblanca.es/logotipo-imagotipo-isotipo-e-isologo/', 'Logotipo, Imagotipo, Isotipo, Isologo', WEB_KEY, 'Logos', '2021/10/15')],
    [Keys.WEB_GESTALT, new Referencia('https://imborrable.com/blog/teoria-de-la-gestalt/', 'Teoria de Gestalt', WEB_KEY, 'Teoria de Gestalt', '2021/12/12')],
    [Keys.WEB_SSR_CSR_SSG_ISG, new Referencia('https://medium.com/@prashantramnyc/server-side-rendering-ssr-vs-client-side-rendering-csr-vs-pre-rendering-using-static-site-89f2d05182ef', 'SSR vs CSR vs SSG', WEB_KEY, 'SSR vs CSR vs SSG', '2022/11/20')],
    [Keys.WEB_ESQUEUMORFISMO, new Referencia('https://aderal.es/estrategias-de-marketing-y-transformacion-digital/nuevas-tendencias-en-diseno-grafico-digital-el-regreso-del-esqueumorfismo/', 'Esqueumorfismo', WEB_KEY, 'Esqueumorfismo', '2023/03/07')],
    [Keys.WEB_MENOR_SORPRESA, new Referencia('https://www.linkedin.com/pulse/principle-least-surprise-incus-data-pty-ltd/', 'Menor Sorpresa', WEB_KEY, 'Menor Sorpresa', '2023/10/01')],
    [Keys.WEB_MICRO_FRONTENED, new Referencia('https://newsletter.systemdesign.one/p/micro-frontends', 'Micro Frontends', WEB_KEY, 'Micro Frontends', '2024/03/07')],
    [Keys.WEB_BUENAS_PRACTICAS, new Referencia('https://dev.to/emmanuelhills/best-practices-for-frontend-web-development-a-comprehensive-guide-27h0', 'Buenas practicas Desarrollo web', WEB_KEY, 'Buenas practicas', '2024/03/31')],
    [Keys.WEB_GOLDEN_SIGNALS, new Referencia('https://www.groundcover.com/blog/4-golden-signals', 'Golden Signals', WEB_KEY, 'Golden Signals', '2024/09/22')
        .addRelatedItems(Keys.OBSERVABILIDAD_MONITORING, Keys.PEOPLE_NO_NEWS_GOOD_NEWS)
    ],
    [Keys.WEB_SIMPLIFY_DESIGN, new Referencia('https://uxdesign.cc/10-heuristics-to-simplify-design-decision-making-36bd41868243', 'Simplificar el Diseño', WEB_KEY, 'Simplificar el diseño', '2024/12/13')],
    [Keys.WEB_ARCHITECTURE, new Referencia('https://medium.com/womenintechnology/modern-web-architecture-101-b430df7b9d8e', 'Modern Web Architecture', WEB_KEY, 'Web Architecture', '2026/08/09')
        .addRelatedItems(Keys.CD_CI_HIDDEN_LAYERS, Keys.FRAMEWORKS_HIDDEN_LAYERS, Keys.NUBE_DNS, Keys.NUBE_LOAD_BALANCING, Keys.NUBE_NATIVE, Keys.PERSISTENCY_INTERMEDIATE_SQL_NO_SQL, Keys.EJECUCION_CACHE_AND_TYPES, Keys.NUBE_CDN_RTT, Keys.SECURITY_ATTACK_PROTOCOLOS, Keys.OBSERVABILIDAD_OBSERVABILITY)
        .addMoreReferences('https://medium.com/storyblocks-engineering/web-architecture-101-a3224e126947')
    ],
    [Keys.WEB_FRONTEND_ARCHITECTURE, new Referencia('https://medium.com/@TusharKanjariya/every-frontend-architecture-pattern-explained-a7ec07e7bbbb', 'Frontened Arquitecture', WEB_KEY, 'Frontened Arquitecture', '2026/09/24')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_MVC, Keys.ESTRATEGIAS_DESARROLLO_BFF)
        .addMoreReferences('https://micro-frontends.org/', 'https://webpack.js.org/concepts/module-federation/', 'https://web.dev/explore/mini-apps?hl=es-419')
    ]
]);

export const NEURO_MARKETING_KEY = 'Neuro-Marketing';
export const NEURO_MARKETING_REF = new Map<string, Referencia>([
    [Keys.NEURO_MARKETING_PESTEL, new Referencia('https://www.simla.com/blog/analisis-pestel', 'Analisis PESTEL', NEURO_MARKETING_KEY, 'Analisis PESTEL', '2023/01/29')],
    [Keys.NEURO_MARKETING_MATRIZ_BCG, new Referencia('https://emprendepyme.net/tipos-de-productos-segun-la-matriz-bcg-y-ejemplos-reales.html', 'Matriz BCG', NEURO_MARKETING_KEY, 'Matriz BCG', '2023/01/29')],
    [Keys.NEURO_MARKETING_B2B_B2C, new Referencia('https://www.uup.es/blog/b2b-y-b2c-que-son-y-que-diferencias-hay-entre-ambos/', 'B2B & B2C', NEURO_MARKETING_KEY, 'B2B & B2C', '2023/02/04')],
    [Keys.NEURO_MARKETING_MATRIZ_ERIC, new Referencia('http://www.azentoconsulting.com/2020/07/21/como-crear-un-nuevo-modelo-de-negocio-o-reformular-nuestro-modelo-de-negocio-ya-existente-la-matriz-eric/', 'Matriz ERIC', NEURO_MARKETING_KEY, 'Matriz ERIC', '2023/01/29')],
    [Keys.NEURO_MARKETING_GAMIFICACION, new Referencia('https://www.yeeply.com/blog/gamificacion-marketing-estrategias-ejemplos/', 'Gamificacion & Marketing', NEURO_MARKETING_KEY, 'Gamificacion & Marketing', '2023/02/08')],
    [Keys.NEURO_MARKETING_MASLOW_BARRET, new Referencia('https://www.equilia.es/es/2020/02/16/los-7-niveles-de-conciencia-de-richard-barrett/', 'Maslow & Barret', NEURO_MARKETING_KEY, 'Maslow & Barret', '2023/02/12', '2026/03/06')],
    [Keys.NEURO_MARKETING_CEREBRO_TRIURNO, new Referencia('https://www.educaciontrespuntocero.com/recursos/neuroeducacion-cerebro-triuno/', 'Cerebro Triurno', NEURO_MARKETING_KEY, 'Cerebro Triurno', '2023/02/19')],
    [Keys.NEURO_MARKETING_ELEMENT_VALUES, new Referencia('https://media.bain.com/elements-of-value/#', 'Elementos de Valor', NEURO_MARKETING_KEY, 'Elementos de Valor', '2023/02/25')],
    [Keys.NEURO_MARKETING_MULTI_OMNI_CANAL, new Referencia('https://www.infobip.com/es/blog/omnicanalidad-vs-multicanalidad-en-que-se-diferencian-y-cuales-son-sus-beneficios', 'Multi & Omni Canalidad', NEURO_MARKETING_KEY, 'Multi & Omni Canalidad', '2023/03/07', '2026/03/06')],
    [Keys.NEURO_MARKETING_BUYER_PERSON, new Referencia('https://www.semrush.com/blog/buyer-persona/', 'Buyer Persona', NEURO_MARKETING_KEY, 'Buyer Persona', '2023/03/11')],
    [Keys.NEURO_MARKETING_WHAT_IS, new Referencia('https://rockcontent.com/es/blog/neuromarketing/', 'Neuro Marketing', NEURO_MARKETING_KEY, 'Neuro Marketing', '2023/04/02')],
    [Keys.NEURO_MARKETING_SEMANTICA_PRAGMATICA, new Referencia('https://creatividadpersuasiva.cl/semiosis-sintaxis-semantica-y-pragmatica/', 'Semantica & Pragmatica', NEURO_MARKETING_KEY, 'Semantica & Pragmatica', '2023/05/22')],
    [Keys.NEURO_MARKETING_PNL, new Referencia('https://psicologiaymente.com/coach/principios-pnl-programacion-neurolinguistica', 'Programación Neurolinguistica', NEURO_MARKETING_KEY, 'Neurolinguistica', '2023/05/28')],
    [Keys.NEURO_MARKETING_JOBS_TO_BE_DONE, new Referencia('https://rockcontent.com/es/blog/jobs-to-be-done/', 'Trabajos por acabar', NEURO_MARKETING_KEY, 'Trabajos por acabar', '2024/05/02')],
    [Keys.NEURO_MARKETING_CUATRO_P, new Referencia('https://www.santanderopenacademy.com/es/blog/las-4-p-del-marketing.html', 'Las 4 P del marketing', NEURO_MARKETING_KEY, '4P & 7P', '2026/03/06')
        .addRelatedItems(Keys.PEOPLE_PEOPLE_PROCESS_TECNOLOGY, Keys.PEOPLE_CUSTOMER_LOYALTY)
    ],
    [Keys.NEURO_MARKETING_CAMPAIGNS_ATRIBUTIONS, new Referencia('https://support.google.com/analytics/answer/10917952', 'Campañas & atribución', NEURO_MARKETING_KEY, 'Campañas & atribución', '2026/11/19')
        .addRelatedItems(Keys.APIS_URI)
        .addMoreReferences('https://support.google.com/analytics/answer/1033863#zippy=%2Cen-este-art%C3%ADculo-se-incluyen-las-siguientes-secciones')
    ],
]);

export const CI_CD_KEY = 'CI/CD-Infraestructura';
export const CI_CD_REF = new Map<string, Referencia>([
    [Keys.CD_CI_CI_CD, new Referencia('https://www.aplyca.com/es/blog/integracion-entrega-continua-ci-cd', 'Integración Continua y Entrega Continua', CI_CD_KEY, 'CI/CD', '2021/03/17', '2024/08/25')],
    [Keys.CD_CI_DEV_OPS, new Referencia('https://www.paradigmadigital.com/techbiz/que-es-devops-y-sobre-todo-que-no-es-devops/', 'DevOps', CI_CD_KEY, 'DevOps', '2021/03/17', '2025/03/15')
        .addRelatedItems(Keys.TESTING_QUALITY_ASSURANCE)
    ],
    [Keys.CD_CI_DEV_SEC_OPS, new Referencia('https://www.computerweekly.com/es/definicion/SecOps-o-DevSecOps', 'SecDevOps y SCA, SAST, DAST', CI_CD_KEY, 'SecDevOps', '2026/04/30', '2026/05/01')
        .addRelatedItems(Keys.BUENAS_PRACTICAS_STATIC_CODE_ANALYSIS, Keys.BUENAS_PRACTICAS_DYNAMIC_CODE_ANALYSIS, Keys.SECURITY_ATTACK_OWASTOP)
        .addMoreReferences('https://checkmarx.com/learn/sca/sca-sast-dast/')
    ],
    [Keys.CD_CI_IAS_CODE, new Referencia('https://www.redhat.com/es/topics/automation/what-is-infrastructure-as-code-iac', 'Infraestructura como Codigo', CI_CD_KEY, 'IaC', '2025/10/18')
        .addRelatedItems(Keys.CONTENEDORES_DOCKER)
        .addMoreReferences('https://glossary.cncf.io/es/immutable-infrastructure/')
    ],
    [Keys.CD_CI_STATELESS_STATEFUL, new Referencia('https://www.redhat.com/en/topics/cloud-native-apps/stateful-vs-stateless', 'Stateful VS Stateless', CI_CD_KEY, 'Stateless VS Stateful', '2023/12/26', '2025/05/01')
        .addRelatedItems(Keys.MICROSERVICES_FUNDAMENTALS, Keys.NUBE_IAAS_PAAS_SAAS, Keys.APIS_IDEMPOTENCIA)
    ],
    [Keys.CD_CI_DEPLOYMENT_PATTERNS, new Referencia('https://newsletter.techworld-with-milan.com/p/what-are-deployment-patterns', 'Patrones de Despliegue', CI_CD_KEY, 'Patrones de Despliegue', '2023/08/22', '2026/07/10')
        .addRelatedItems(Keys.NUBE_PROVISIONING, Keys.PERSISTENCY_ADVANCED_MIGRATIONS, Keys.NUBE_NATIVE)
        .addMoreReferences('https://learn.microsoft.com/en-us/training/modules/introduction-to-deployment-patterns/3-examine-classical-deployment-patterns')
    ],
    [Keys.CD_CI_INDUSTRIAL_DEV_OPS, new Referencia('https://itrevolution.com/articles/what-is-industrial-devops/', 'Industrial DevOps', CI_CD_KEY, 'Industrial DevOps', '2023/11/21')
        .addRelatedItems(Keys.TESTING_ADVANCED_SHIFT_LEFT_SHIFT_RIGHT)
    ],
    [Keys.CD_CI_DEPLOYMENT_PIPELINES, new Referencia('https://semaphoreci.com/blog/cicd-pipeline', 'Pipelines', CI_CD_KEY, '¿ Que es un Pipeline ?', '2023/12/26', '2025/05/04')
        .addRelatedItems(Keys.CONTENEDORES_ORCHESTRATION)
    ],
    [Keys.CD_CI_CELL_BASED_ARQUITECTURE, new Referencia('https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/what-is-a-cell-based-architecture.html', 'Cell Based Arquitecture', CI_CD_KEY, 'Cell Based Arquitecture', '2024/08/25')],
    [Keys.CD_CI_RULES, new Referencia('https://semaphoreci.com/blog/rules-ci-pipeline', 'Reglas de un Pipeline', CI_CD_KEY, 'Pipelines Rules', '2024/12/26')
        .addRelatedItems(Keys.GIT_BRANCHS, Keys.CALIDAD_LINTING, Keys.TESTING_PIRAMIDE, Keys.CONTENEDORES_DOCKER)
    ],
    [Keys.CD_CI_HEALTH_CHECK, new Referencia('https://www.samuelfaj.com/es/blog/health-checks-cloud-run-startup-liveness-readiness/', 'Health Check', CI_CD_KEY, 'Health Check', '2026/10/04')
        .addRelatedItems(Keys.OBSERVABILIDAD_ACTUATORS, Keys.CONTENEDORES_KUBERNETES)
        .addMoreReferences('https://kubernetes.io/docs/concepts/workloads/pods/probes/')
    ],
    [Keys.CD_CI_FAILOVER, new Referencia('https://stackoverflow.blog/2020/10/23/adrian-cockcroft-aws-failover-chaos-engineering-fault-tolerance-distaster-recovery/', 'Failover & Ingenieria del caos', CI_CD_KEY, 'Failover, Caos, Resiliencia', '2025/04/06')
        .addRelatedItems(Keys.OBSERVABILIDAD_SRE, Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE, Keys.NUBE_DISPONIBILITY)
    ],
    [Keys.CD_CI_MONITORING, new Referencia('https://www.squadcast.com/blog/comparing-uptime-monitoring-heartbeat-monitoring-and-synthetic-monitoring', 'Monitoreo de un sistema', CI_CD_KEY, 'Monitoreo', '2025/05/01')
        .addRelatedItems(Keys.NUBE_DISPONIBILITY, Keys.OBSERVABILIDAD_SRE, Keys.NUBE_LOAD_BALANCING, Keys.HARDWARE_ESCALAMIENTO, Keys.WEB_GOLDEN_SIGNALS, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRANSACTIONS)
    ],
    [Keys.CD_CI_DEPLOYMENT_ARQUITECTURE, new Referencia('https://medium.com/nerd-for-tech/software-deployment-as-architecture-648867bdb77c', 'Implementación como Arquitectura', CI_CD_KEY, 'Deploy & Arquitectura', '2025/06/12')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_DESCOMPOSICION_MODULAR, Keys.ARQUITECTURAS_IMPL_MONOLITOS, Keys.VERSIONAMIENTO_BACKWARD_AND_BREAKING_CHANGES, Keys.VERSIONAMIENTO_VERSIONAMIENTO, Keys.APIS_REST_VS_MESSAGING, Keys.ANALISIS_BOUNDED_CONTEXT, Keys.MICROSERVICES_ARQUITECTURAS, Keys.CONTENEDORES_ORCHESTRATION, Keys.NUBE_NATIVE, Keys.MALAS_PRACTICAS_DEATH_BY_MICROSERVICES)
    ],
    [Keys.CD_CI_INFRAESTRUCTURE_DESIGN, new Referencia('https://medium.com/@osomudeyazudonu/10-infrastructure-design-choices-that-will-haunt-you-in-production-31c1c83fb2a3', 'Diseño & infraestructura', CI_CD_KEY, 'Diseño & infraestructura', '2025/09/02')
        .addRelatedItems(Keys.TESTING_ADVANCED_ENVIRONMENT, Keys.SYSTEM_THINKING_II, Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE, Keys.APIS_API_FIRST, Keys.MICROSERVICES_ADVANCED_PROBLEMS, Keys.LEYES_MURPHY, Keys.SECURITY_LEAST_PRIVILEGE, Keys.PATRONES_ADVANCED_DISTRIBUTED_SYSTEMS, Keys.CALIDAD_CODE_REVIEWS, Keys.HARDWARE_ESCALAMIENTO, Keys.NUBE_DISPONIBILITY, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRACING)
        .addMoreReferences('https://www.enterspeed.com/insights/it-infrastructure-design-building-a-scalable-and-secure-foundation')
    ],
    [Keys.CD_CI_DI_RPO_RTO, new Referencia('https://www.acronis.com/es/blog/posts/rto-rpo/', 'Disaster Recovery, RPO & RTO', CI_CD_KEY, 'DI & RPO & RTO', '2025/09/05', '2025/10/19')
        .addRelatedItems(Keys.NUBE_DISPONIBILITY)
        .addMoreReferences('https://docs.aws.amazon.com/es_es/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html')
    ],
    [Keys.CD_CI_BAAS_RAAS_DRAAC_DRAAS, new Referencia('https://stonefly.com/blog/baas-vs-raas-vs-draas-comparison/', 'BaaS, RaaS, DRaaC, DRaaS', CI_CD_KEY, 'BaaS, RaaS, DRaaC, DRaaS', '2025/10/19')
        .addRelatedItems(Keys.NUBE_IAAS_PAAS_SAAS, Keys.NUBE_CAAS_DAAS_FAAS)
        .addMoreReferences('https://www.linkedin.com/pulse/fail-smart-codifying-disaster-recovery-dr-20-instant-resilience-tmovc/')
    ],
    [Keys.CD_CI_ROLLING_DEPLOYMENT, new Referencia('https://octopus.com/devops/software-deployments/rolling-deployment/', 'Rolling deployment', CI_CD_KEY, 'Rolling deployment', '2026/01/25')
        .addRelatedItems(Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE, Keys.TESTING_ADVANCED_ENVIRONMENT, Keys.VERSIONAMIENTO_BACKWARD_AND_BREAKING_CHANGES)
    ],
    [Keys.CD_CI_CONFIGURATION_PATTERNS, new Referencia('https://www.linkedin.com/posts/many-devops-engineers-dont-know-there-are-share-7460168423919222784-gfsG/', 'Configuration patterns', CI_CD_KEY, 'Configuration patterns', '2026/05/23')
        .addRelatedItems(Keys.COMPILACION_COMPILACION, Keys.EJECUCION_MEMORY_MANAGEMENT, Keys.CONTENEDORES_ORCHESTRATION)
    ],
    [Keys.CD_CI_SIGTERM, new Referencia('https://medium.com/@gaddamnaveen192/thinking-like-a-senior-engineer-what-happens-when-your-service-gets-sigterm-71d4b666b068', 'Signal Terminate', CI_CD_KEY, 'SIGTERM', '2026/05/29')
        .addRelatedItems(Keys.EJECUCION_PROCESS_AND_THREADS, Keys.CONTENEDORES_ORCHESTRATION, Keys.PERSISTENCY_ADVANCED_LONG_TRANSACTIONS)
    ],
    [Keys.CD_CI_HIDDEN_LAYERS, new Referencia('https://medium.com/javarevisited/your-code-runs-on-nine-layers-of-infrastructure-you-didnt-write-a18e5c6075b7', 'Capas Ocultas II', CI_CD_KEY, 'Hidden Layers II', '2026/07/29')
        .addRelatedItems(Keys.CONTENEDORES_ORCHESTRATION, Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, Keys.FRAMEWORKS_HIDDEN_LAYERS, Keys.HARDWARE_OPERATIVE_SYSTEM, Keys.HARDWARE_VIRTUAL_MACHINES_VS_CONTAINERS, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.CD_CI_CELL_BASED_ARQUITECTURE, Keys.CONTENEDORES_RUNTIME)
    ],
    [Keys.CD_CI_RUNBOOK, new Referencia('https://www.pagerduty.com/resources/automation/learn/what-is-a-runbook/', 'Runbook', CI_CD_KEY, 'Runbook', '2026/11/20')
        .addRelatedItems(Keys.CD_CI_ROLLING_DEPLOYMENT, Keys.VERSIONAMIENTO_RELEASE_DEPLOY, Keys.CONOCIMIENTOS_EMPIRICOS_BREAKING_PRODUCTION_LESSONS, Keys.CD_CI_ROLLING_DEPLOYMENT, Keys.OBSERVABILIDAD_MONITORING_AND_ALERTS, Keys.CALIDAD_ESTABILIDAD, Keys.PEOPLE_PEOPLE_PROCESS_TECNOLOGY, Keys.ESTRATEGIAS_DESARROLLO_BOTTOM_UP_AND_TOP_DOWN)
        .addMoreReferences('https://www.solarwinds.com/blog/runbook-vs-playbook-whats-the-difference')
    ]
]);

export const MICRO_SERVICES_KEY = 'Microservicios-Introduccion';
export const MICRO_SERVICES_REF = new Map<string, Referencia>([
    [Keys.MICROSERVICES_ANALISIS, new Referencia('https://foojay.io/today/microservices-design-principles-for-well-crafted-architecture/', 'Diseño de Microservicios', MICRO_SERVICES_KEY, 'Diseño ', '2024/10/22')
        .addRelatedItems(Keys.PRINCIPIOS_SOLID, Keys.POO_POO)
    ],
    [Keys.MICROSERVICES_FUNDAMENTALS, new Referencia('https://medium.com/@kumuthini.program/micro-services-fundamentals-dc0fc369d75e', 'Bases de Microservicios', MICRO_SERVICES_KEY, 'Bases', '2025/03/18')
        .addRelatedItems(Keys.META_ESTRUCTURAS_SISTEMAS_COMPLEJOS)
    ],
    [Keys.MICROSERVICES_BENEFITS, new Referencia('https://www.milanjovanovic.tech/blog/understanding-microservices-core-concepts-and-benefits', 'Beneficios de Microservicios', MICRO_SERVICES_KEY, 'Beneficios', '2025/06/09')
        .addRelatedItems(Keys.ANALISIS_BOUNDED_CONTEXT, Keys.REQUISITOS_BUSINESS_VALUE, Keys.META_ESTRUCTURAS_LAYERS_SOFTWARE, Keys.APIS_REST_VS_MESSAGING, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.LEYES_CONWAY, Keys.CD_CI_DEV_OPS, Keys.APIS_IDEMPOTENCIA, Keys.SYSTEM_DESIGN_SYSTEM_TYPES_I, Keys.PERSISTENCY_ADVANCED_CONSISTENCY, Keys.ARQUITECTURAS_IMPL_MONOLITOS)
    ],
    [Keys.MICROSERVICES_ARQUITECTURAS, new Referencia('https://martinfowler.com/articles/microservices.html', 'Microservicios & Arquitectura', MICRO_SERVICES_KEY, 'Arquitecturas', '2021/01/09', '2026/06/27')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.ARQUITECTURAS_IMPL_STYLES_I)
        .addMoreReferences('https://aws.amazon.com/es/microservices/')
    ],
    [Keys.MICROSERVICES_BEST_PRACTICES, new Referencia('https://www.linkedin.com/posts/nelsonamigoscode_systemdesign-coding-interviewtips-activity-7206618794188750848-lNtj/', 'Microservicios, buenas practicas', MICRO_SERVICES_KEY, 'Buenas Practicas', '2024/08/17', '2024/08/18')
        .addRelatedItems(Keys.PRINCIPIOS_KISS, Keys.MICROSERVICES_ARQUITECTURAS, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN)
    ],
    [Keys.MICROSERVICES_TRADEOFFS, new Referencia('https://martinfowler.com/articles/microservice-trade-offs.html', 'Microservicios Tradeoffs', MICRO_SERVICES_KEY, 'Pros & Contras', '2025/01/18')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_DESCOMPOSICION_MODULAR, Keys.LEYES_CONWAY, Keys.CD_CI_CI_CD, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.NUBE_CAP_TEOREMA)
    ],
    [Keys.MICROSERVICES_PATTERNS, new Referencia('https://blog.openreplay.com/7-microservice-design-patterns-to-use/', 'Patrones & Microservicios', MICRO_SERVICES_KEY, 'Patrones', '2025/01/19', '2025/10/01')
        .addRelatedItems(Keys.ANALISIS_LIGHT_EVENTS_VS_RICH_EVENTS, Keys.PATRONES_ADVANCED_SAGA, Keys.PATRONES_ADVANCED_DISTRIBUTED_SYSTEMS, Keys.MICROSERVICES_ADVANCED_IDEMPOTENCY_I, Keys.MICROSERVICES_BEST_PRACTICES, Keys.ESTRATEGIAS_DESARROLLO_BFF, Keys.APIS_GATEWAY, Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE, Keys.PATRONES_ADVANCED_CLOUD_DESIGN_PATTERNS, Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS)
        .addMoreReferences('https://codefarm0.medium.com/5-critical-microservices-patterns-that-actually-work-in-production-66716db72b41')
    ],
    [Keys.MICROSERVICES_ESENTIAL_COMPONENTS, new Referencia('https://newsletter.systemdesigncodex.com/p/essential-components-of-a-production-069', 'Componentes Esenciales', MICRO_SERVICES_KEY, 'Componentes Esenciales', '2025/06/23')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.SYSTEM_DESIGN_QUEUES, Keys.HARDWARE_ESCALAMIENTO, Keys.FRAMEWORKS_FRAMEWORKS, Keys.PERSISTENCY_INTERMEDIATE_SQL_NO_SQL, Keys.META_CARACTERISTICAS_CACHE, Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, Keys.OBSERVABILIDAD_OBSERVABILITY, Keys.APIS_RATE_LIMITING)
    ],
    [Keys.MICROSERVICES_PUSH_POLL, new Referencia('https://theburningmonk.com/2025/05/understanding-push-vs-poll-in-event-driven-architectures/', 'Push VS Poll', MICRO_SERVICES_KEY, 'Push VS Poll', '2025/06/04')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.SYSTEM_DESIGN_QUEUES, Keys.ANALISIS_LIGHT_EVENTS_VS_RICH_EVENTS, Keys.PARADIGMAS_REACTIVO)
    ],
    [Keys.MICROSERVICES_POLLING, new Referencia('https://dev.to/debajit13/short-polling-vs-long-polling-a-comprehensive-guide-for-developers-31j3', 'Long polling VS Short polling', MICRO_SERVICES_KEY, 'Long VS Short', '2025/08/22')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.SYSTEM_DESIGN_QUEUES, Keys.APIS_WEB_HOOK_VS_SOCKET_VS_SSE, Keys.PATRONES_ADVANCED_INBOX)
        .addMoreReferences('https://www.geeksforgeeks.org/javascript/what-is-long-polling-and-short-polling/')
    ],
    [Keys.MICROSERVICES_EVENTS_VS_REQUEST_RESPONSE, new Referencia('https://javascript.plainenglish.io/event-driven-architecture-vs-request-response-developer-guide-acec290f44a1', 'Basado en Eventos VS Request-Response', MICRO_SERVICES_KEY, 'Events VS Requests', '2025/06/30')
        .addRelatedItems(Keys.SYSTEM_DESIGN_SYSTEM_TYPES_I, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.PATRONES_ADVANCED_DISTRIBUTED_SYSTEMS)
    ],
    [Keys.MICROSERVICES_DATA_ACCESS_PATTERNS, new Referencia('https://medium.com/@jaredhatfield/data-access-patterns-in-microservices-1e51d26ee205', 'Acceso a datos & comunicación', MICRO_SERVICES_KEY, 'Comunicación', '2025/12/29', '2026/08/20')
        .addRelatedItems(Keys.NUBE_LATENCY, Keys.POO_COUPLING_AND_COHESION, Keys.APIS_REST_VS_MESSAGING, Keys.VERSIONAMIENTO_VERSIONAMIENTO, Keys.PERSISTENCY_ADVANCED_SCALING_DB, Keys.ANALISIS_DATA_ETL_ELT, Keys.ANALISIS_DATA_BATCH_VS_STREAM, Keys.ANALISIS_DATA_STREAMING_VS_MESSAGING, Keys.PATRONES_ADVANCED_MESSAGING, Keys.SYSTEM_DESIGN_CONCEPTS_II, Keys.VERSIONAMIENTO_EVOLUTION_SCHEMA_AND_SCHEMA_REGISTRY, Keys.ANALISIS_ASYNCHRONUS_WORKFLOW)
        .addMoreReferences('https://www.linkedin.com/posts/udayaidev_java-springboot-microservices-share-7490800811330121729-41_L/', 'https://nordicapis.com/what-are-over-fetching-and-under-fetching/')
    ],
    [Keys.MICROSERVICES_BY_DEFAULT, new Referencia('https://levelup.gitconnected.com/why-you-should-never-default-to-microservices-c952903fbcb6', 'Microservicios por defecto', MICRO_SERVICES_KEY, '¿ Usarlos por defecto ?', '2024/10/12')
        .addRelatedItems(Keys.TESTING_MOCKS, Keys.APIS_REST_VS_MESSAGING, Keys.ARQUITECTURAS_IMPL_MONOLITOS)
    ]
]);

export const MICRO_SERVICES_ADVANCED_KEY = 'Microservicios-Avanzado';
export const MICRO_SERVICES_ADVANCED_REF = new Map<string, Referencia>([
    [Keys.MICROSERVICES_ADVANCED_ANTI_PATTERNS_I, new Referencia('https://www.macropatternsconsortium.com/blog/microservices-anti-patterns', 'Antipatrones & Microservicios I', MICRO_SERVICES_ADVANCED_KEY, 'Antipatrones I', '2025/01/19', '2026/04/04')
        .addRelatedItems(Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE, Keys.META_ESTRUCTURAS_SERIALIZATION_DESERIALIZATION, Keys.CONOCIMIENTOS_EMPIRICOS_PASTA_THEORY, Keys.MALAS_PRACTICAS_DEATH_BY_MICROSERVICES)
        .addMoreReferences('https://sacavix.substack.com/p/los-7-asesinos-de-la-arquitectura')
    ],
    [Keys.MICROSERVICES_ADVANCED_ANTI_PATTERNS_II, new Referencia('https://www.designgurus.io/blog/10-common-microservices-anti-patterns', 'Antipatrones & Microservicios II', MICRO_SERVICES_ADVANCED_KEY, 'Antipatrones II', '2026/11/07')
        .addRelatedItems(Keys.OBSERVABILIDAD_OBSERVABILITY, Keys.PATRONES_ADVANCED_SAGA, Keys.CD_CI_HEALTH_CHECK, Keys.PERSISTENCY_ADVANCED_CONSISTENCY, Keys.ANALISIS_DATA_GOLDEN_RECORD, Keys.BUENAS_PRACTICAS_NAMING_CONVENTION)
        .addMoreReferences('https://dzone.com/articles/10-microservices-anti-patterns-you-need-to-avoid')
    ],
    [Keys.MICROSERVICES_ADVANCED_PRODUCER_CONSUMER_PROBLEM, new Referencia('https://www.baeldung.com/java-producer-consumer-problem', 'Problema Productor Consumidor', MICRO_SERVICES_ADVANCED_KEY, 'Productor-Consumidor', '2025/02/15')
        .addRelatedItems(Keys.SYSTEM_DESIGN_QUEUES, Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM, Keys.EJECUCION_PROCESS_AND_THREADS)
    ],
    [Keys.MICROSERVICES_ADVANCED_IDEMPOTENCY_I, new Referencia('https://microservices.io/post/microservices/patterns/2020/10/16/idempotent-consumer.html', 'Idempotencia & Duplicacion I', MICRO_SERVICES_ADVANCED_KEY, 'Idempotencia I', '2025/09/01')
        .addRelatedItems(Keys.SYSTEM_DESIGN_QUEUES, Keys.ANALISIS_DELIVERY_GUARANTEE, Keys.ANALISIS_LIGHT_EVENTS_VS_RICH_EVENTS, Keys.PATRONES_ADVANCED_OUTBOX, Keys.ANALISIS_DATA_CHANGE_DATA_CAPTURE, Keys.PERSISTENCY_ADVANCED_NO_SQL_TYPES, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.OBSERVABILIDAD_COMMON_METRICS_I, Keys.PERSISTENCY_INTERMEDIATE_INDICES, Keys.PERSISTENCY_ADVANCED_UPSERT)
        .addMoreReferences('https://nejckorasa.github.io/posts/idempotent-kafka-procesing/', 'https://medium.com/@zdb.dashti/exactly-once-semantics-using-the-idempotent-consumer-pattern-927b2595f231', 'https://www.rabbitmq.com/docs/confirms')
    ],
    [Keys.MICROSERVICES_ADVANCED_IDEMPOTENCY_II, new Referencia('https://medium.com/javarevisited/idempotency-in-distributed-systems-preventing-duplicate-operations-85ce4468d161', 'Idempotencia & Duplicacion II', MICRO_SERVICES_ADVANCED_KEY, 'Idempotencia II', '2026/02/15')
        .addRelatedItems(Keys.MICROSERVICES_ADVANCED_DEAD_LETTER_QUEUE, Keys.META_CARACTERISTICAS_CACHE, Keys.APIS_IDEMPOTENCIA, Keys.ANALISIS_DATA_DEDUPLICATION, Keys.PERSISTENCY_CONSTRAINTS, Keys.APIS_HTTP_CODES, Keys.EJECUCION_DEAD_LOCKS)
        .addMoreReferences('https://dev.to/woovi/practical-usages-of-idempotency-3926')
    ],
    [Keys.MICROSERVICES_ADVANCED_CACHE_FAILS, new Referencia('https://www.linkedin.com/posts/bytebytego_systemdesign-coding-interviewtips-activity-7296767687978827776-Dizz/', 'Fallos del cache', MICRO_SERVICES_ADVANCED_KEY, 'Fallos del cache', '2025/02/22')
        .addRelatedItems(Keys.META_CARACTERISTICAS_CACHE, Keys.PERSISTENCY_ADVANCED_SCALING_DB)
    ],
    [Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRACING, new Referencia('https://www.dynatrace.com/news/blog/what-is-distributed-tracing/', 'Tracing Distribuido', MICRO_SERVICES_ADVANCED_KEY, 'Tracing Distribuido', '2025/02/23')
        .addRelatedItems(Keys.OBSERVABILIDAD_OBSERVABILITY, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.BUENAS_PRACTICAS_DEBUGGING, Keys.BUENAS_PRACTICAS_LOGGING)
    ],
    [Keys.MICROSERVICES_ADVANCED_DEAD_LETTER_QUEUE, new Referencia('https://www.geeksforgeeks.org/dead-letter-queue-system-design/', 'Dead Letter Queue - DLQ & DLT', MICRO_SERVICES_ADVANCED_KEY, 'Dead Letter Queue', '2025/02/26')
        .addRelatedItems(Keys.SYSTEM_DESIGN_QUEUES)
    ],
    [Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRANSACTIONS, new Referencia('https://gist.github.com/rponte/9477858e619d8b986e17771c8be7827f', 'Transacciones Distribuidas', MICRO_SERVICES_ADVANCED_KEY, 'Transacciones Distribuidas', '2025/03/14', '2026/11/28')
        .addRelatedItems(Keys.NUBE_TWO_PHASE_COMMIT, Keys.PERSISTENCY_ACID, Keys.PATRONES_ADVANCED_SAGA, Keys.OBSERVABILIDAD_OBSERVABILITY, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.PERSISTENCY_ADVANCED_CONSISTENCY)
        .addMoreReferences('https://medium.com/javarevisited/10-advanced-distributed-transaction-patterns-every-principal-engineer-should-master-118091ce04cb')
    ],
    [Keys.MICROSERVICES_ADVANCED_PROBLEMS, new Referencia('https://blog.container-solutions.com/why-im-no-longer-talking-to-architects-about-microservices', 'Problemas de los Microservicios', MICRO_SERVICES_ADVANCED_KEY, 'Problemas', '2025/03/17')
        .addRelatedItems(Keys.CONTENEDORES_ORCHESTRATION, Keys.MALAS_PRACTICAS_DEATH_BY_MICROSERVICES, Keys.CD_CI_DEV_OPS, Keys.METODOLOGIAS_AGILES, Keys.OBSERVABILIDAD_SRE, Keys.OBSERVABILIDAD_OBSERVABILITY, Keys.PEOPLE_ONA)
    ],
    [Keys.MICROSERVICES_ADVANCED_ARQUITECTURE_BACK_MONOLITH, new Referencia('https://medium.com/mr-plan-publication/the-surprising-comeback-of-monoliths-why-big-names-are-moving-applications-from-microservices-to-6f43a69179dc', '¿ Regresar a un monolito ?', MICRO_SERVICES_ADVANCED_KEY, '¿ Regresar a un monolito ?', '2025/07/27')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_MONOLITOS, Keys.ARQUITECTURAS_HOW_TO_CHOOSE_IT, Keys.ARQUITECTURAS_IMPL_MODULITHS, Keys.ANALISIS_COHESERS_DECOUPLERS, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.PRINCIPIOS_POC, Keys.NUBE_DISPONIBILITY)
        .addMoreReferences('https://medium.com/mr-plan-publication/monolith-architecture-software-architecture-part-1-845a04ab303c', 'https://medium.com/mr-plan-publication/microservices-and-microservice-architecture-software-architecture-part-2-7ee5fb796270')
    ],
    [Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_MONOLITH, new Referencia('https://levelup.gitconnected.com/your-microservices-strategy-is-broken-you-built-a-distributed-monolith-332f74867f73', 'Monolito distribuido', MICRO_SERVICES_ADVANCED_KEY, 'Monolito distribuido', '2025/09/27')
        .addRelatedItems(Keys.NUBE_CAP_TEOREMA, Keys.ARQUITECTURAS_IMPL_MONOLITOS, Keys.ARQUITECTURAS_IMPL_MODULITHS, Keys.NUBE_FALACIES_DYSTRIBUTED_SYSTEMS, Keys.TESTING_INTEGRATION, Keys.NUBE_TWO_PHASE_COMMIT, Keys.PATRONES_ADVANCED_SAGA, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.EJECUCION_CACHE_AND_TYPES, Keys.CD_CI_FAILOVER, Keys.CD_CI_DEPLOYMENT_PIPELINES, Keys.PATRONES_ADVANCED_STRANGLER_FIG, Keys.ANALISIS_STRATEGIC_DESIGN, Keys.OBSERVABILIDAD_SRE, Keys.CD_CI_DEV_OPS, Keys.VERSIONAMIENTO_VERSIONAMIENTO)
    ],
    [Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_LOCKING, new Referencia('https://codefarm0.medium.com/distributed-locking-under-the-hood-of-coordination-2ef8b039c13f', 'Bloqueo distribuido', MICRO_SERVICES_ADVANCED_KEY, 'Bloqueo distribuido', '2025/10/31')
        .addRelatedItems(Keys.PERSISTENCY_ADVANCED_LOCKING, Keys.EJECUCION_DEAD_LOCKS, Keys.EJECUCION_CONCURRENCY_AND_PARALLELISM, Keys.PATRONES_ADVANCED_DISTRIBUTED_SYSTEMS, Keys.OBSERVABILIDAD_COMMON_METRICS_I)
    ],
    [Keys.MICROSERVICES_ADVANCED_PROCESSING_ARCHETYPES, new Referencia('https://medium.com/@jaredhatfield/lessons-in-asynchronous-messaging-patterns-pitfalls-and-best-practices-35254b3218e8', 'Arquetipos de procesamiento de mensajes', MICRO_SERVICES_ADVANCED_KEY, 'Arquetipos Procesamiento', '2026/01/01')
        .addRelatedItems(Keys.ANALISIS_DATA_BATCH_VS_STREAM, Keys.ANALISIS_DATA_ETL_ELT, Keys.BUENAS_PRACTICAS_AGGREGATES, Keys.PATRONES_ADVANCED_FOR_INTEGRATION, Keys.PATRONES_ADVANCED_MESSAGING, Keys.PATRONES_ADVANCED_RESILIENCIA, Keys.ANALISIS_TYPE_EVENTS, Keys.OBSERVABILIDAD_COMMON_METRICS_I)
    ],
    [Keys.MICROSERVICES_ADVANCED_SPLIT_BRAIN, new Referencia('https://www.starwindsoftware.com/blog/whats-split-brain-and-how-to-avoid-it/', 'Split Brain', MICRO_SERVICES_ADVANCED_KEY, 'Split Brain', '2026/03/11')
        .addRelatedItems(Keys.PATRONES_ADVANCED_SAGA, Keys.CD_CI_MONITORING, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.NUBE_PACELC)
        .addMoreReferences('https://dzone.com/articles/split-brain-in-distributed-systems')
    ],
    [Keys.MICROSERVICES_ADVANCED_IMPORTANT_CONCEPTS, new Referencia('https://www.linkedin.com/posts/anton-martyniuk_i-paid-1000-to-learn-microservices-this-share-7506238011374968834-Qtqh/', 'Conceptos importantes & Aprendizajes', MICRO_SERVICES_ADVANCED_KEY, 'Conceptos importantes', '2026/09/20')
        .addRelatedItems(Keys.ARQUITECTURAS_IMPL_MONOLITOS, Keys.MICROSERVICES_BY_DEFAULT, Keys.VERSIONAMIENTO_EVOLUTION_SCHEMA_AND_SCHEMA_REGISTRY, Keys.OBSERVABILIDAD_OBSERVABILITY, Keys.TESTING_CONTRACT_TESTING, Keys.SYSTEM_DESIGN_FAILS_I, Keys.SYSTEM_DESIGN_FAILS_II, Keys.ANALISIS_BOUNDED_CONTEXT, Keys.MALAS_PRACTICAS_DEATH_BY_MICROSERVICES, Keys.CD_CI_DEPLOYMENT_PIPELINES, Keys.PERSISTENCY_ADVANCED_SCALING_DB, Keys.CD_CI_DEPLOYMENT_PATTERNS)
        .addMoreReferences('https://www.linkedin.com/posts/rocky-bhatia-a4801010_microservices-dont-fail-because-theyre-share-7505588571316154368-hlSD/')
    ],
    [Keys.MICROSERVICES_ADVANCED_EVENT_LOSS_DUPLICATION_REPROCESING, new Referencia('https://codefarm0.medium.com/how-to-handle-event-loss-duplicate-events-and-reprocessing-in-event-driven-architecture-70b57dff6a2e', 'Duplicación, Perdida y Reprocesamiento', MICRO_SERVICES_ADVANCED_KEY, 'Manejo de Eventos', '2026/11/07')
        .addRelatedItems(Keys.PERSISTENCY_ADVANCED_CONSISTENCY_EVENTUAL, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.ANALISIS_DELIVERY_GUARANTEE, Keys.ANALISIS_PROJECTIONS, Keys.COMPILACION_DETERMINISTIC_NON_DETERMINISTIC, Keys.SECURITY_HASHING_ENCRYPTION, Keys.PERSISTENCY_ADVANCED_UPSERT, Keys.MICROSERVICES_PUSH_POLL)
        .addMoreReferences('https://martinfowler.com/eaaDev/EventSourcing.html')
    ],
    [Keys.MICROSERVICES_ADVANCED_DURABLE_EXECUTION, new Referencia('https://temporal.io/blog/what-is-durable-execution', 'Ejecución duradera', MICRO_SERVICES_ADVANCED_KEY, 'Durable Execution', '2026/12/26')
        .addRelatedItems(Keys.PATRONES_ADVANCED_RESILIENCIA, Keys.PATRONES_ADVANCED_PERSISTENCE_PATTERNS, Keys.ARQUITECTURAS_IMPL_EVENT_DRIVEN, Keys.EJECUCION_EXPRESIONES_CRON, Keys.META_ESTRUCTURAS_MAQUINA_ESTADOS, Keys.APIS_IDEMPOTENCIA, Keys.COMPILACION_DETERMINISTIC_NON_DETERMINISTIC)
        .addMoreReferences('https://temporal.io/blog/what-is-durable-execution')
    ]
]);

export const OBSERVABILIDAD_KEY = 'Observabilidad';
export const OBSERVABILIDAD_REF = new Map<string, Referencia>([
    [Keys.OBSERVABILIDAD_OBSERVABILITY, new Referencia('https://medium.com/@rcougil/software-observabilidad-logs-m%C3%A9tricas-y-trazabilidad-d5bcca56608d', 'Observabilidad', OBSERVABILIDAD_KEY, 'Observabilidad', '2024/05/26', '2025/11/02')
        .addRelatedItems(Keys.META_ESTRUCTURAS_LOGS, Keys.MICROSERVICES_ADVANCED_DISTRIBUTED_TRACING)
        .addMoreReferences('https://engineering.theblueground.com/a-software-engineers-guide-to-observability/')
    ],
    [Keys.OBSERVABILIDAD_COMMON_METRICS_I, new Referencia('https://medium.com/javarevisited/dont-go-into-your-system-design-interview-without-mastering-this-31ee7af2ed7b', 'Metricas comunes en System Design I', OBSERVABILIDAD_KEY, 'Metricas comunes I', '2025/04/26')
        .addRelatedItems(Keys.META_CARACTERISTICAS_CACHE, Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, Keys.CD_CI_FAILOVER, Keys.PERSISTENCY_ACID)
        .addMoreReferences("https://systemdesignschool.io/fundamentals/qps", "https://speedscale.com/blog/determine-transactions-per-second/", "https://medium.com/@alexa.polly007/understanding-caching-eviction-invalidation-patterns-and-their-use-cases-9fbfd34be970")
    ],
    [Keys.OBSERVABILIDAD_COMMON_METRICS_II, new Referencia('https://newsletter.systemdesigncodex.com/p/top-system-design-performance-metrics', 'Metricas comunes en System Design II', OBSERVABILIDAD_KEY, 'Metricas comunes II', '2026/07/18')
        .addRelatedItems(Keys.NUBE_DISPONIBILITY, Keys.HARDWARE_ESCALAMIENTO, Keys.SYSTEM_DESIGN_RESILIENCE, Keys.SYSTEM_DESIGN_SINGLE_POINT_OF_FAILURE)
        .addMoreReferences("https://medium.com/@yvmmfyd/escalabilidad-y-elasticidad-sin-complicaciones-una-gu%C3%ADa-para-ingenieros-de-datos-fd598c97a349", 'https://www.geeksforgeeks.org/operating-systems/redundancy-in-system-design/')
    ],
    [Keys.OBSERVABILIDAD_MONITORING, new Referencia('https://www.hiberus.com/crecemos-contigo/uso-de-los-apm-monitoreo-del-rendimiento-de-aplicaciones/', 'Aplication Performance Management', OBSERVABILIDAD_KEY, 'Monitoreo(APM)', '2022/04/29', '2026/03/10')
        .addRelatedItems(Keys.HARDWARE_IO_BOUND_CPU_BOUND, Keys.BUENAS_PRACTICAS_LOGGING, Keys.CD_CI_MONITORING)
    ],
    [Keys.OBSERVABILIDAD_MONITORING_AND_ALERTS, new Referencia('https://edgedelta.com/company/blog/monitoring-and-alerting-best-practices', 'Monitoreo & Alertas', OBSERVABILIDAD_KEY, 'Monitoreo & Alertas', '2025/10/12')
        .addRelatedItems(Keys.TESTING_ADVANCED_PERFORMANCE, Keys.PEOPLE_DIKW, Keys.SECURITY_MATRIZ_DE_RIESGOS, Keys.BUILD_INSTRUMENTS, Keys.BUILD_SDK_VS_API, Keys.PEOPLE_POST_MORTEM, Keys.CD_CI_MONITORING)
        .addMoreReferences('https://opentelemetry.io/docs/what-is-opentelemetry/', 'https://opentelemetry.io/docs/concepts/instrumentation/zero-code/', 'https://betterstack.com/community/guides/monitoring/what-is-metrics-monitoring-alerting/')
    ],
    [Keys.OBSERVABILIDAD_FATIGUE_ALERTS, new Referencia('https://pandorafms.com/blog/es/fatiga-de-alertas/', 'Fatiga de Alertas', OBSERVABILIDAD_KEY, 'Fatiga de Alertas', '2026/10/12')
        .addRelatedItems(Keys.CD_CI_MONITORING, Keys.PEOPLE_BURNOUT)
        .addMoreReferences('https://www.atlassian.com/incident-management/on-call/alert-fatigue')
    ],
    [Keys.OBSERVABILIDAD_SRE, new Referencia('https://aws.amazon.com/es/what-is/sre/', 'Ingenieria de Fiabilidad del Sitio', OBSERVABILIDAD_KEY, 'SRE', '2025/03/15')
        .addRelatedItems(Keys.ESTRATEGIAS_DESARROLLO_SDLC, Keys.CD_CI_DEV_OPS)
        .addMoreReferences('https://sre.google/books/', 'https://sre.google/sre-book/monitoring-distributed-systems/')
    ],
    [Keys.OBSERVABILIDAD_SLA_SLI_SLO, new Referencia('https://www.atlassian.com/es/incident-management/kpis/sla-vs-slo-vs-sli', 'SLA - SLO - SLI', OBSERVABILIDAD_KEY, 'SLA - SLO - SLI', '2026/09/06')
        .addMoreReferences('https://www.atlassystems.com/blog/sla-severity-levels')
    ],
    [Keys.OBSERVABILIDAD_TIME_SERIES, new Referencia('https://www.honeycomb.io/blog/time-series-database', 'Time Series', OBSERVABILIDAD_KEY, 'Time Series', '2026/07/17')
        .addRelatedItems(Keys.PERSISTENCY_DB_TYPES)
    ],
    [Keys.OBSERVABILIDAD_CARDINALITY, new Referencia('https://grafana.com/blog/what-are-cardinality-spikes-and-why-do-they-matter/', 'Alta Cardinalidad', OBSERVABILIDAD_KEY, 'Cardinalidad', '2026/03/04')
        .addMoreReferences('https://chronosphere.io/learn/what-is-high-cardinality/')
    ],
    [Keys.OBSERVABILIDAD_ACTUATORS, new Referencia('https://medium.com/@gaddamnaveen192/stop-watching-production-fail-do-this-instead-446b7c44b62a', 'Actuators', OBSERVABILIDAD_KEY, 'Actuators', '2026/03/05')
        .addRelatedItems(Keys.CD_CI_DI_RPO_RTO, Keys.EJECUCION_CACHE_AND_TYPES, Keys.PATRONES_ADVANCED_RESILIENCIA)
        .addMoreReferences('https://www.syscrest.com/2025/02/securing-spring-boot-actuator/')
    ],
    [Keys.OBSERVABILIDAD_CORRELATION_CAUSATION, new Referencia('https://www.jmp.com/es/statistics-knowledge-portal/what-is-correlation', 'Correlación & Causalidad', OBSERVABILIDAD_KEY, 'Correlación & Causalidad', '2025/03/08')
        .addRelatedItems(Keys.TESTING_GRAFOS_CAUSA_EFECTO)
        .addMoreReferences('https://www.jmp.com/es/statistics-knowledge-portal/what-is-correlation/correlation-vs-causation', 'https://tylervigen.com/spurious-correlations')
    ],
    [Keys.OBSERVABILIDAD_API_OBSERBILITY, new Referencia('https://www.linkedin.com/posts/ankit-pangasa_systemdesign-apis-observability-share-7509085609114820608-0Z-Y/', 'Observabilidad de un API', OBSERVABILIDAD_KEY, 'Observabilidad & APIs', '2026/10/02')
        .addRelatedItems(Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, Keys.WEB_GOLDEN_SIGNALS, Keys.APIS_LATENCY_THROUGHPUT_BANDWITH, Keys.OBSERVABILIDAD_COMMON_METRICS_I, Keys.CD_CI_HEALTH_CHECK)
        .addMoreReferences('https://www.dynatrace.com/news/blog/what-is-api-monitoring/')
    ]
]);

const linkReferencia = new LinkReferencia();
export const LAST_ITEM = linkReferencia.getLastKeyByType('read');
export const LAST_UPDATE = linkReferencia.getLastKeyByType('update');