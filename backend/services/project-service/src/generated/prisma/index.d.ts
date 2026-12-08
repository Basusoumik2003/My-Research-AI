
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model ResearchProject
 * 
 */
export type ResearchProject = $Result.DefaultSelection<Prisma.$ResearchProjectPayload>
/**
 * Model ProjectObjective
 * 
 */
export type ProjectObjective = $Result.DefaultSelection<Prisma.$ProjectObjectivePayload>
/**
 * Model ResearchQuestion
 * 
 */
export type ResearchQuestion = $Result.DefaultSelection<Prisma.$ResearchQuestionPayload>
/**
 * Model ProjectTag
 * 
 */
export type ProjectTag = $Result.DefaultSelection<Prisma.$ProjectTagPayload>
/**
 * Model ProjectActivity
 * 
 */
export type ProjectActivity = $Result.DefaultSelection<Prisma.$ProjectActivityPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const ProjectStatus: {
  PLANNING: 'PLANNING',
  IN_PROGRESS: 'IN_PROGRESS',
  ON_HOLD: 'ON_HOLD',
  COMPLETED: 'COMPLETED',
  ARCHIVED: 'ARCHIVED'
};

export type ProjectStatus = (typeof ProjectStatus)[keyof typeof ProjectStatus]


export const ProjectPriority: {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL'
};

export type ProjectPriority = (typeof ProjectPriority)[keyof typeof ProjectPriority]


export const ObjectiveStatus: {
  NOT_STARTED: 'NOT_STARTED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED'
};

export type ObjectiveStatus = (typeof ObjectiveStatus)[keyof typeof ObjectiveStatus]


export const ResearchQuestionStatus: {
  OPEN: 'OPEN',
  UNDER_INVESTIGATION: 'UNDER_INVESTIGATION',
  ANSWERED: 'ANSWERED'
};

export type ResearchQuestionStatus = (typeof ResearchQuestionStatus)[keyof typeof ResearchQuestionStatus]


export const ProjectActivityType: {
  PROJECT_CREATED: 'PROJECT_CREATED',
  PROJECT_UPDATED: 'PROJECT_UPDATED',
  STATUS_CHANGED: 'STATUS_CHANGED',
  OBJECTIVE_ADDED: 'OBJECTIVE_ADDED',
  OBJECTIVE_UPDATED: 'OBJECTIVE_UPDATED',
  OBJECTIVE_COMPLETED: 'OBJECTIVE_COMPLETED',
  QUESTION_ADDED: 'QUESTION_ADDED',
  QUESTION_UPDATED: 'QUESTION_UPDATED',
  PROJECT_ARCHIVED: 'PROJECT_ARCHIVED',
  PROJECT_RESTORED: 'PROJECT_RESTORED',
  PROJECT_DELETED: 'PROJECT_DELETED'
};

export type ProjectActivityType = (typeof ProjectActivityType)[keyof typeof ProjectActivityType]

}

export type ProjectStatus = $Enums.ProjectStatus

export const ProjectStatus: typeof $Enums.ProjectStatus

export type ProjectPriority = $Enums.ProjectPriority

export const ProjectPriority: typeof $Enums.ProjectPriority

export type ObjectiveStatus = $Enums.ObjectiveStatus

export const ObjectiveStatus: typeof $Enums.ObjectiveStatus

export type ResearchQuestionStatus = $Enums.ResearchQuestionStatus

export const ResearchQuestionStatus: typeof $Enums.ResearchQuestionStatus

export type ProjectActivityType = $Enums.ProjectActivityType

export const ProjectActivityType: typeof $Enums.ProjectActivityType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more ResearchProjects
 * const researchProjects = await prisma.researchProject.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more ResearchProjects
   * const researchProjects = await prisma.researchProject.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.researchProject`: Exposes CRUD operations for the **ResearchProject** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResearchProjects
    * const researchProjects = await prisma.researchProject.findMany()
    * ```
    */
  get researchProject(): Prisma.ResearchProjectDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.projectObjective`: Exposes CRUD operations for the **ProjectObjective** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectObjectives
    * const projectObjectives = await prisma.projectObjective.findMany()
    * ```
    */
  get projectObjective(): Prisma.ProjectObjectiveDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.researchQuestion`: Exposes CRUD operations for the **ResearchQuestion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResearchQuestions
    * const researchQuestions = await prisma.researchQuestion.findMany()
    * ```
    */
  get researchQuestion(): Prisma.ResearchQuestionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.projectTag`: Exposes CRUD operations for the **ProjectTag** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectTags
    * const projectTags = await prisma.projectTag.findMany()
    * ```
    */
  get projectTag(): Prisma.ProjectTagDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.projectActivity`: Exposes CRUD operations for the **ProjectActivity** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectActivities
    * const projectActivities = await prisma.projectActivity.findMany()
    * ```
    */
  get projectActivity(): Prisma.ProjectActivityDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    ResearchProject: 'ResearchProject',
    ProjectObjective: 'ProjectObjective',
    ResearchQuestion: 'ResearchQuestion',
    ProjectTag: 'ProjectTag',
    ProjectActivity: 'ProjectActivity'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "researchProject" | "projectObjective" | "researchQuestion" | "projectTag" | "projectActivity"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      ResearchProject: {
        payload: Prisma.$ResearchProjectPayload<ExtArgs>
        fields: Prisma.ResearchProjectFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResearchProjectFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchProjectPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResearchProjectFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchProjectPayload>
          }
          findFirst: {
            args: Prisma.ResearchProjectFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchProjectPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResearchProjectFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchProjectPayload>
          }
          findMany: {
            args: Prisma.ResearchProjectFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchProjectPayload>[]
          }
          create: {
            args: Prisma.ResearchProjectCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchProjectPayload>
          }
          createMany: {
            args: Prisma.ResearchProjectCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResearchProjectCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchProjectPayload>[]
          }
          delete: {
            args: Prisma.ResearchProjectDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchProjectPayload>
          }
          update: {
            args: Prisma.ResearchProjectUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchProjectPayload>
          }
          deleteMany: {
            args: Prisma.ResearchProjectDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResearchProjectUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResearchProjectUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchProjectPayload>[]
          }
          upsert: {
            args: Prisma.ResearchProjectUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchProjectPayload>
          }
          aggregate: {
            args: Prisma.ResearchProjectAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResearchProject>
          }
          groupBy: {
            args: Prisma.ResearchProjectGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResearchProjectGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResearchProjectCountArgs<ExtArgs>
            result: $Utils.Optional<ResearchProjectCountAggregateOutputType> | number
          }
        }
      }
      ProjectObjective: {
        payload: Prisma.$ProjectObjectivePayload<ExtArgs>
        fields: Prisma.ProjectObjectiveFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectObjectiveFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectObjectivePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectObjectiveFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectObjectivePayload>
          }
          findFirst: {
            args: Prisma.ProjectObjectiveFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectObjectivePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectObjectiveFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectObjectivePayload>
          }
          findMany: {
            args: Prisma.ProjectObjectiveFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectObjectivePayload>[]
          }
          create: {
            args: Prisma.ProjectObjectiveCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectObjectivePayload>
          }
          createMany: {
            args: Prisma.ProjectObjectiveCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectObjectiveCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectObjectivePayload>[]
          }
          delete: {
            args: Prisma.ProjectObjectiveDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectObjectivePayload>
          }
          update: {
            args: Prisma.ProjectObjectiveUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectObjectivePayload>
          }
          deleteMany: {
            args: Prisma.ProjectObjectiveDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectObjectiveUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectObjectiveUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectObjectivePayload>[]
          }
          upsert: {
            args: Prisma.ProjectObjectiveUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectObjectivePayload>
          }
          aggregate: {
            args: Prisma.ProjectObjectiveAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectObjective>
          }
          groupBy: {
            args: Prisma.ProjectObjectiveGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectObjectiveGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectObjectiveCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectObjectiveCountAggregateOutputType> | number
          }
        }
      }
      ResearchQuestion: {
        payload: Prisma.$ResearchQuestionPayload<ExtArgs>
        fields: Prisma.ResearchQuestionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResearchQuestionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchQuestionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResearchQuestionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchQuestionPayload>
          }
          findFirst: {
            args: Prisma.ResearchQuestionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchQuestionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResearchQuestionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchQuestionPayload>
          }
          findMany: {
            args: Prisma.ResearchQuestionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchQuestionPayload>[]
          }
          create: {
            args: Prisma.ResearchQuestionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchQuestionPayload>
          }
          createMany: {
            args: Prisma.ResearchQuestionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResearchQuestionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchQuestionPayload>[]
          }
          delete: {
            args: Prisma.ResearchQuestionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchQuestionPayload>
          }
          update: {
            args: Prisma.ResearchQuestionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchQuestionPayload>
          }
          deleteMany: {
            args: Prisma.ResearchQuestionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResearchQuestionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResearchQuestionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchQuestionPayload>[]
          }
          upsert: {
            args: Prisma.ResearchQuestionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResearchQuestionPayload>
          }
          aggregate: {
            args: Prisma.ResearchQuestionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResearchQuestion>
          }
          groupBy: {
            args: Prisma.ResearchQuestionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResearchQuestionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResearchQuestionCountArgs<ExtArgs>
            result: $Utils.Optional<ResearchQuestionCountAggregateOutputType> | number
          }
        }
      }
      ProjectTag: {
        payload: Prisma.$ProjectTagPayload<ExtArgs>
        fields: Prisma.ProjectTagFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectTagFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTagPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectTagFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTagPayload>
          }
          findFirst: {
            args: Prisma.ProjectTagFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTagPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectTagFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTagPayload>
          }
          findMany: {
            args: Prisma.ProjectTagFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTagPayload>[]
          }
          create: {
            args: Prisma.ProjectTagCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTagPayload>
          }
          createMany: {
            args: Prisma.ProjectTagCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectTagCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTagPayload>[]
          }
          delete: {
            args: Prisma.ProjectTagDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTagPayload>
          }
          update: {
            args: Prisma.ProjectTagUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTagPayload>
          }
          deleteMany: {
            args: Prisma.ProjectTagDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectTagUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectTagUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTagPayload>[]
          }
          upsert: {
            args: Prisma.ProjectTagUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTagPayload>
          }
          aggregate: {
            args: Prisma.ProjectTagAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectTag>
          }
          groupBy: {
            args: Prisma.ProjectTagGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectTagGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectTagCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectTagCountAggregateOutputType> | number
          }
        }
      }
      ProjectActivity: {
        payload: Prisma.$ProjectActivityPayload<ExtArgs>
        fields: Prisma.ProjectActivityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectActivityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectActivityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectActivityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectActivityPayload>
          }
          findFirst: {
            args: Prisma.ProjectActivityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectActivityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectActivityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectActivityPayload>
          }
          findMany: {
            args: Prisma.ProjectActivityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectActivityPayload>[]
          }
          create: {
            args: Prisma.ProjectActivityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectActivityPayload>
          }
          createMany: {
            args: Prisma.ProjectActivityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectActivityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectActivityPayload>[]
          }
          delete: {
            args: Prisma.ProjectActivityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectActivityPayload>
          }
          update: {
            args: Prisma.ProjectActivityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectActivityPayload>
          }
          deleteMany: {
            args: Prisma.ProjectActivityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectActivityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectActivityUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectActivityPayload>[]
          }
          upsert: {
            args: Prisma.ProjectActivityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectActivityPayload>
          }
          aggregate: {
            args: Prisma.ProjectActivityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectActivity>
          }
          groupBy: {
            args: Prisma.ProjectActivityGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectActivityGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectActivityCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectActivityCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    researchProject?: ResearchProjectOmit
    projectObjective?: ProjectObjectiveOmit
    researchQuestion?: ResearchQuestionOmit
    projectTag?: ProjectTagOmit
    projectActivity?: ProjectActivityOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ResearchProjectCountOutputType
   */

  export type ResearchProjectCountOutputType = {
    objectives: number
    questions: number
    tags: number
    activities: number
  }

  export type ResearchProjectCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    objectives?: boolean | ResearchProjectCountOutputTypeCountObjectivesArgs
    questions?: boolean | ResearchProjectCountOutputTypeCountQuestionsArgs
    tags?: boolean | ResearchProjectCountOutputTypeCountTagsArgs
    activities?: boolean | ResearchProjectCountOutputTypeCountActivitiesArgs
  }

  // Custom InputTypes
  /**
   * ResearchProjectCountOutputType without action
   */
  export type ResearchProjectCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProjectCountOutputType
     */
    select?: ResearchProjectCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ResearchProjectCountOutputType without action
   */
  export type ResearchProjectCountOutputTypeCountObjectivesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectObjectiveWhereInput
  }

  /**
   * ResearchProjectCountOutputType without action
   */
  export type ResearchProjectCountOutputTypeCountQuestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResearchQuestionWhereInput
  }

  /**
   * ResearchProjectCountOutputType without action
   */
  export type ResearchProjectCountOutputTypeCountTagsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectTagWhereInput
  }

  /**
   * ResearchProjectCountOutputType without action
   */
  export type ResearchProjectCountOutputTypeCountActivitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectActivityWhereInput
  }


  /**
   * Models
   */

  /**
   * Model ResearchProject
   */

  export type AggregateResearchProject = {
    _count: ResearchProjectCountAggregateOutputType | null
    _min: ResearchProjectMinAggregateOutputType | null
    _max: ResearchProjectMaxAggregateOutputType | null
  }

  export type ResearchProjectMinAggregateOutputType = {
    id: string | null
    userId: string | null
    title: string | null
    slug: string | null
    description: string | null
    researchDomain: string | null
    researchSubDomain: string | null
    methodology: string | null
    hypothesis: string | null
    status: $Enums.ProjectStatus | null
    priority: $Enums.ProjectPriority | null
    startDate: Date | null
    targetCompletionDate: Date | null
    completedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    archivedAt: Date | null
    deletedAt: Date | null
  }

  export type ResearchProjectMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    title: string | null
    slug: string | null
    description: string | null
    researchDomain: string | null
    researchSubDomain: string | null
    methodology: string | null
    hypothesis: string | null
    status: $Enums.ProjectStatus | null
    priority: $Enums.ProjectPriority | null
    startDate: Date | null
    targetCompletionDate: Date | null
    completedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    archivedAt: Date | null
    deletedAt: Date | null
  }

  export type ResearchProjectCountAggregateOutputType = {
    id: number
    userId: number
    title: number
    slug: number
    description: number
    researchDomain: number
    researchSubDomain: number
    methodology: number
    hypothesis: number
    status: number
    priority: number
    startDate: number
    targetCompletionDate: number
    completedAt: number
    createdAt: number
    updatedAt: number
    archivedAt: number
    deletedAt: number
    _all: number
  }


  export type ResearchProjectMinAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    slug?: true
    description?: true
    researchDomain?: true
    researchSubDomain?: true
    methodology?: true
    hypothesis?: true
    status?: true
    priority?: true
    startDate?: true
    targetCompletionDate?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
    archivedAt?: true
    deletedAt?: true
  }

  export type ResearchProjectMaxAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    slug?: true
    description?: true
    researchDomain?: true
    researchSubDomain?: true
    methodology?: true
    hypothesis?: true
    status?: true
    priority?: true
    startDate?: true
    targetCompletionDate?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
    archivedAt?: true
    deletedAt?: true
  }

  export type ResearchProjectCountAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    slug?: true
    description?: true
    researchDomain?: true
    researchSubDomain?: true
    methodology?: true
    hypothesis?: true
    status?: true
    priority?: true
    startDate?: true
    targetCompletionDate?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
    archivedAt?: true
    deletedAt?: true
    _all?: true
  }

  export type ResearchProjectAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResearchProject to aggregate.
     */
    where?: ResearchProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResearchProjects to fetch.
     */
    orderBy?: ResearchProjectOrderByWithRelationInput | ResearchProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResearchProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResearchProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResearchProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResearchProjects
    **/
    _count?: true | ResearchProjectCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResearchProjectMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResearchProjectMaxAggregateInputType
  }

  export type GetResearchProjectAggregateType<T extends ResearchProjectAggregateArgs> = {
        [P in keyof T & keyof AggregateResearchProject]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResearchProject[P]>
      : GetScalarType<T[P], AggregateResearchProject[P]>
  }




  export type ResearchProjectGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResearchProjectWhereInput
    orderBy?: ResearchProjectOrderByWithAggregationInput | ResearchProjectOrderByWithAggregationInput[]
    by: ResearchProjectScalarFieldEnum[] | ResearchProjectScalarFieldEnum
    having?: ResearchProjectScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResearchProjectCountAggregateInputType | true
    _min?: ResearchProjectMinAggregateInputType
    _max?: ResearchProjectMaxAggregateInputType
  }

  export type ResearchProjectGroupByOutputType = {
    id: string
    userId: string
    title: string
    slug: string | null
    description: string | null
    researchDomain: string
    researchSubDomain: string | null
    methodology: string | null
    hypothesis: string | null
    status: $Enums.ProjectStatus
    priority: $Enums.ProjectPriority
    startDate: Date | null
    targetCompletionDate: Date | null
    completedAt: Date | null
    createdAt: Date
    updatedAt: Date
    archivedAt: Date | null
    deletedAt: Date | null
    _count: ResearchProjectCountAggregateOutputType | null
    _min: ResearchProjectMinAggregateOutputType | null
    _max: ResearchProjectMaxAggregateOutputType | null
  }

  type GetResearchProjectGroupByPayload<T extends ResearchProjectGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResearchProjectGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResearchProjectGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResearchProjectGroupByOutputType[P]>
            : GetScalarType<T[P], ResearchProjectGroupByOutputType[P]>
        }
      >
    >


  export type ResearchProjectSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    title?: boolean
    slug?: boolean
    description?: boolean
    researchDomain?: boolean
    researchSubDomain?: boolean
    methodology?: boolean
    hypothesis?: boolean
    status?: boolean
    priority?: boolean
    startDate?: boolean
    targetCompletionDate?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    archivedAt?: boolean
    deletedAt?: boolean
    objectives?: boolean | ResearchProject$objectivesArgs<ExtArgs>
    questions?: boolean | ResearchProject$questionsArgs<ExtArgs>
    tags?: boolean | ResearchProject$tagsArgs<ExtArgs>
    activities?: boolean | ResearchProject$activitiesArgs<ExtArgs>
    _count?: boolean | ResearchProjectCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["researchProject"]>

  export type ResearchProjectSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    title?: boolean
    slug?: boolean
    description?: boolean
    researchDomain?: boolean
    researchSubDomain?: boolean
    methodology?: boolean
    hypothesis?: boolean
    status?: boolean
    priority?: boolean
    startDate?: boolean
    targetCompletionDate?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    archivedAt?: boolean
    deletedAt?: boolean
  }, ExtArgs["result"]["researchProject"]>

  export type ResearchProjectSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    title?: boolean
    slug?: boolean
    description?: boolean
    researchDomain?: boolean
    researchSubDomain?: boolean
    methodology?: boolean
    hypothesis?: boolean
    status?: boolean
    priority?: boolean
    startDate?: boolean
    targetCompletionDate?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    archivedAt?: boolean
    deletedAt?: boolean
  }, ExtArgs["result"]["researchProject"]>

  export type ResearchProjectSelectScalar = {
    id?: boolean
    userId?: boolean
    title?: boolean
    slug?: boolean
    description?: boolean
    researchDomain?: boolean
    researchSubDomain?: boolean
    methodology?: boolean
    hypothesis?: boolean
    status?: boolean
    priority?: boolean
    startDate?: boolean
    targetCompletionDate?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    archivedAt?: boolean
    deletedAt?: boolean
  }

  export type ResearchProjectOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "title" | "slug" | "description" | "researchDomain" | "researchSubDomain" | "methodology" | "hypothesis" | "status" | "priority" | "startDate" | "targetCompletionDate" | "completedAt" | "createdAt" | "updatedAt" | "archivedAt" | "deletedAt", ExtArgs["result"]["researchProject"]>
  export type ResearchProjectInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    objectives?: boolean | ResearchProject$objectivesArgs<ExtArgs>
    questions?: boolean | ResearchProject$questionsArgs<ExtArgs>
    tags?: boolean | ResearchProject$tagsArgs<ExtArgs>
    activities?: boolean | ResearchProject$activitiesArgs<ExtArgs>
    _count?: boolean | ResearchProjectCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ResearchProjectIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ResearchProjectIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ResearchProjectPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResearchProject"
    objects: {
      objectives: Prisma.$ProjectObjectivePayload<ExtArgs>[]
      questions: Prisma.$ResearchQuestionPayload<ExtArgs>[]
      tags: Prisma.$ProjectTagPayload<ExtArgs>[]
      activities: Prisma.$ProjectActivityPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      title: string
      slug: string | null
      description: string | null
      researchDomain: string
      researchSubDomain: string | null
      methodology: string | null
      hypothesis: string | null
      status: $Enums.ProjectStatus
      priority: $Enums.ProjectPriority
      startDate: Date | null
      targetCompletionDate: Date | null
      completedAt: Date | null
      createdAt: Date
      updatedAt: Date
      archivedAt: Date | null
      deletedAt: Date | null
    }, ExtArgs["result"]["researchProject"]>
    composites: {}
  }

  type ResearchProjectGetPayload<S extends boolean | null | undefined | ResearchProjectDefaultArgs> = $Result.GetResult<Prisma.$ResearchProjectPayload, S>

  type ResearchProjectCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResearchProjectFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResearchProjectCountAggregateInputType | true
    }

  export interface ResearchProjectDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResearchProject'], meta: { name: 'ResearchProject' } }
    /**
     * Find zero or one ResearchProject that matches the filter.
     * @param {ResearchProjectFindUniqueArgs} args - Arguments to find a ResearchProject
     * @example
     * // Get one ResearchProject
     * const researchProject = await prisma.researchProject.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResearchProjectFindUniqueArgs>(args: SelectSubset<T, ResearchProjectFindUniqueArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResearchProject that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResearchProjectFindUniqueOrThrowArgs} args - Arguments to find a ResearchProject
     * @example
     * // Get one ResearchProject
     * const researchProject = await prisma.researchProject.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResearchProjectFindUniqueOrThrowArgs>(args: SelectSubset<T, ResearchProjectFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResearchProject that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchProjectFindFirstArgs} args - Arguments to find a ResearchProject
     * @example
     * // Get one ResearchProject
     * const researchProject = await prisma.researchProject.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResearchProjectFindFirstArgs>(args?: SelectSubset<T, ResearchProjectFindFirstArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResearchProject that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchProjectFindFirstOrThrowArgs} args - Arguments to find a ResearchProject
     * @example
     * // Get one ResearchProject
     * const researchProject = await prisma.researchProject.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResearchProjectFindFirstOrThrowArgs>(args?: SelectSubset<T, ResearchProjectFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResearchProjects that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchProjectFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResearchProjects
     * const researchProjects = await prisma.researchProject.findMany()
     * 
     * // Get first 10 ResearchProjects
     * const researchProjects = await prisma.researchProject.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const researchProjectWithIdOnly = await prisma.researchProject.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResearchProjectFindManyArgs>(args?: SelectSubset<T, ResearchProjectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResearchProject.
     * @param {ResearchProjectCreateArgs} args - Arguments to create a ResearchProject.
     * @example
     * // Create one ResearchProject
     * const ResearchProject = await prisma.researchProject.create({
     *   data: {
     *     // ... data to create a ResearchProject
     *   }
     * })
     * 
     */
    create<T extends ResearchProjectCreateArgs>(args: SelectSubset<T, ResearchProjectCreateArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResearchProjects.
     * @param {ResearchProjectCreateManyArgs} args - Arguments to create many ResearchProjects.
     * @example
     * // Create many ResearchProjects
     * const researchProject = await prisma.researchProject.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResearchProjectCreateManyArgs>(args?: SelectSubset<T, ResearchProjectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResearchProjects and returns the data saved in the database.
     * @param {ResearchProjectCreateManyAndReturnArgs} args - Arguments to create many ResearchProjects.
     * @example
     * // Create many ResearchProjects
     * const researchProject = await prisma.researchProject.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResearchProjects and only return the `id`
     * const researchProjectWithIdOnly = await prisma.researchProject.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResearchProjectCreateManyAndReturnArgs>(args?: SelectSubset<T, ResearchProjectCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResearchProject.
     * @param {ResearchProjectDeleteArgs} args - Arguments to delete one ResearchProject.
     * @example
     * // Delete one ResearchProject
     * const ResearchProject = await prisma.researchProject.delete({
     *   where: {
     *     // ... filter to delete one ResearchProject
     *   }
     * })
     * 
     */
    delete<T extends ResearchProjectDeleteArgs>(args: SelectSubset<T, ResearchProjectDeleteArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResearchProject.
     * @param {ResearchProjectUpdateArgs} args - Arguments to update one ResearchProject.
     * @example
     * // Update one ResearchProject
     * const researchProject = await prisma.researchProject.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResearchProjectUpdateArgs>(args: SelectSubset<T, ResearchProjectUpdateArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResearchProjects.
     * @param {ResearchProjectDeleteManyArgs} args - Arguments to filter ResearchProjects to delete.
     * @example
     * // Delete a few ResearchProjects
     * const { count } = await prisma.researchProject.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResearchProjectDeleteManyArgs>(args?: SelectSubset<T, ResearchProjectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResearchProjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchProjectUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResearchProjects
     * const researchProject = await prisma.researchProject.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResearchProjectUpdateManyArgs>(args: SelectSubset<T, ResearchProjectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResearchProjects and returns the data updated in the database.
     * @param {ResearchProjectUpdateManyAndReturnArgs} args - Arguments to update many ResearchProjects.
     * @example
     * // Update many ResearchProjects
     * const researchProject = await prisma.researchProject.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResearchProjects and only return the `id`
     * const researchProjectWithIdOnly = await prisma.researchProject.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ResearchProjectUpdateManyAndReturnArgs>(args: SelectSubset<T, ResearchProjectUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResearchProject.
     * @param {ResearchProjectUpsertArgs} args - Arguments to update or create a ResearchProject.
     * @example
     * // Update or create a ResearchProject
     * const researchProject = await prisma.researchProject.upsert({
     *   create: {
     *     // ... data to create a ResearchProject
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResearchProject we want to update
     *   }
     * })
     */
    upsert<T extends ResearchProjectUpsertArgs>(args: SelectSubset<T, ResearchProjectUpsertArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResearchProjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchProjectCountArgs} args - Arguments to filter ResearchProjects to count.
     * @example
     * // Count the number of ResearchProjects
     * const count = await prisma.researchProject.count({
     *   where: {
     *     // ... the filter for the ResearchProjects we want to count
     *   }
     * })
    **/
    count<T extends ResearchProjectCountArgs>(
      args?: Subset<T, ResearchProjectCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResearchProjectCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResearchProject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchProjectAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ResearchProjectAggregateArgs>(args: Subset<T, ResearchProjectAggregateArgs>): Prisma.PrismaPromise<GetResearchProjectAggregateType<T>>

    /**
     * Group by ResearchProject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchProjectGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ResearchProjectGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResearchProjectGroupByArgs['orderBy'] }
        : { orderBy?: ResearchProjectGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ResearchProjectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResearchProjectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResearchProject model
   */
  readonly fields: ResearchProjectFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResearchProject.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResearchProjectClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    objectives<T extends ResearchProject$objectivesArgs<ExtArgs> = {}>(args?: Subset<T, ResearchProject$objectivesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    questions<T extends ResearchProject$questionsArgs<ExtArgs> = {}>(args?: Subset<T, ResearchProject$questionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tags<T extends ResearchProject$tagsArgs<ExtArgs> = {}>(args?: Subset<T, ResearchProject$tagsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    activities<T extends ResearchProject$activitiesArgs<ExtArgs> = {}>(args?: Subset<T, ResearchProject$activitiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ResearchProject model
   */
  interface ResearchProjectFieldRefs {
    readonly id: FieldRef<"ResearchProject", 'String'>
    readonly userId: FieldRef<"ResearchProject", 'String'>
    readonly title: FieldRef<"ResearchProject", 'String'>
    readonly slug: FieldRef<"ResearchProject", 'String'>
    readonly description: FieldRef<"ResearchProject", 'String'>
    readonly researchDomain: FieldRef<"ResearchProject", 'String'>
    readonly researchSubDomain: FieldRef<"ResearchProject", 'String'>
    readonly methodology: FieldRef<"ResearchProject", 'String'>
    readonly hypothesis: FieldRef<"ResearchProject", 'String'>
    readonly status: FieldRef<"ResearchProject", 'ProjectStatus'>
    readonly priority: FieldRef<"ResearchProject", 'ProjectPriority'>
    readonly startDate: FieldRef<"ResearchProject", 'DateTime'>
    readonly targetCompletionDate: FieldRef<"ResearchProject", 'DateTime'>
    readonly completedAt: FieldRef<"ResearchProject", 'DateTime'>
    readonly createdAt: FieldRef<"ResearchProject", 'DateTime'>
    readonly updatedAt: FieldRef<"ResearchProject", 'DateTime'>
    readonly archivedAt: FieldRef<"ResearchProject", 'DateTime'>
    readonly deletedAt: FieldRef<"ResearchProject", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResearchProject findUnique
   */
  export type ResearchProjectFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchProjectInclude<ExtArgs> | null
    /**
     * Filter, which ResearchProject to fetch.
     */
    where: ResearchProjectWhereUniqueInput
  }

  /**
   * ResearchProject findUniqueOrThrow
   */
  export type ResearchProjectFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchProjectInclude<ExtArgs> | null
    /**
     * Filter, which ResearchProject to fetch.
     */
    where: ResearchProjectWhereUniqueInput
  }

  /**
   * ResearchProject findFirst
   */
  export type ResearchProjectFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchProjectInclude<ExtArgs> | null
    /**
     * Filter, which ResearchProject to fetch.
     */
    where?: ResearchProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResearchProjects to fetch.
     */
    orderBy?: ResearchProjectOrderByWithRelationInput | ResearchProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResearchProjects.
     */
    cursor?: ResearchProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResearchProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResearchProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResearchProjects.
     */
    distinct?: ResearchProjectScalarFieldEnum | ResearchProjectScalarFieldEnum[]
  }

  /**
   * ResearchProject findFirstOrThrow
   */
  export type ResearchProjectFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchProjectInclude<ExtArgs> | null
    /**
     * Filter, which ResearchProject to fetch.
     */
    where?: ResearchProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResearchProjects to fetch.
     */
    orderBy?: ResearchProjectOrderByWithRelationInput | ResearchProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResearchProjects.
     */
    cursor?: ResearchProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResearchProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResearchProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResearchProjects.
     */
    distinct?: ResearchProjectScalarFieldEnum | ResearchProjectScalarFieldEnum[]
  }

  /**
   * ResearchProject findMany
   */
  export type ResearchProjectFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchProjectInclude<ExtArgs> | null
    /**
     * Filter, which ResearchProjects to fetch.
     */
    where?: ResearchProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResearchProjects to fetch.
     */
    orderBy?: ResearchProjectOrderByWithRelationInput | ResearchProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResearchProjects.
     */
    cursor?: ResearchProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResearchProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResearchProjects.
     */
    skip?: number
    distinct?: ResearchProjectScalarFieldEnum | ResearchProjectScalarFieldEnum[]
  }

  /**
   * ResearchProject create
   */
  export type ResearchProjectCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchProjectInclude<ExtArgs> | null
    /**
     * The data needed to create a ResearchProject.
     */
    data: XOR<ResearchProjectCreateInput, ResearchProjectUncheckedCreateInput>
  }

  /**
   * ResearchProject createMany
   */
  export type ResearchProjectCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResearchProjects.
     */
    data: ResearchProjectCreateManyInput | ResearchProjectCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResearchProject createManyAndReturn
   */
  export type ResearchProjectCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * The data used to create many ResearchProjects.
     */
    data: ResearchProjectCreateManyInput | ResearchProjectCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResearchProject update
   */
  export type ResearchProjectUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchProjectInclude<ExtArgs> | null
    /**
     * The data needed to update a ResearchProject.
     */
    data: XOR<ResearchProjectUpdateInput, ResearchProjectUncheckedUpdateInput>
    /**
     * Choose, which ResearchProject to update.
     */
    where: ResearchProjectWhereUniqueInput
  }

  /**
   * ResearchProject updateMany
   */
  export type ResearchProjectUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResearchProjects.
     */
    data: XOR<ResearchProjectUpdateManyMutationInput, ResearchProjectUncheckedUpdateManyInput>
    /**
     * Filter which ResearchProjects to update
     */
    where?: ResearchProjectWhereInput
    /**
     * Limit how many ResearchProjects to update.
     */
    limit?: number
  }

  /**
   * ResearchProject updateManyAndReturn
   */
  export type ResearchProjectUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * The data used to update ResearchProjects.
     */
    data: XOR<ResearchProjectUpdateManyMutationInput, ResearchProjectUncheckedUpdateManyInput>
    /**
     * Filter which ResearchProjects to update
     */
    where?: ResearchProjectWhereInput
    /**
     * Limit how many ResearchProjects to update.
     */
    limit?: number
  }

  /**
   * ResearchProject upsert
   */
  export type ResearchProjectUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchProjectInclude<ExtArgs> | null
    /**
     * The filter to search for the ResearchProject to update in case it exists.
     */
    where: ResearchProjectWhereUniqueInput
    /**
     * In case the ResearchProject found by the `where` argument doesn't exist, create a new ResearchProject with this data.
     */
    create: XOR<ResearchProjectCreateInput, ResearchProjectUncheckedCreateInput>
    /**
     * In case the ResearchProject was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResearchProjectUpdateInput, ResearchProjectUncheckedUpdateInput>
  }

  /**
   * ResearchProject delete
   */
  export type ResearchProjectDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchProjectInclude<ExtArgs> | null
    /**
     * Filter which ResearchProject to delete.
     */
    where: ResearchProjectWhereUniqueInput
  }

  /**
   * ResearchProject deleteMany
   */
  export type ResearchProjectDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResearchProjects to delete
     */
    where?: ResearchProjectWhereInput
    /**
     * Limit how many ResearchProjects to delete.
     */
    limit?: number
  }

  /**
   * ResearchProject.objectives
   */
  export type ResearchProject$objectivesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveInclude<ExtArgs> | null
    where?: ProjectObjectiveWhereInput
    orderBy?: ProjectObjectiveOrderByWithRelationInput | ProjectObjectiveOrderByWithRelationInput[]
    cursor?: ProjectObjectiveWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectObjectiveScalarFieldEnum | ProjectObjectiveScalarFieldEnum[]
  }

  /**
   * ResearchProject.questions
   */
  export type ResearchProject$questionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionInclude<ExtArgs> | null
    where?: ResearchQuestionWhereInput
    orderBy?: ResearchQuestionOrderByWithRelationInput | ResearchQuestionOrderByWithRelationInput[]
    cursor?: ResearchQuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResearchQuestionScalarFieldEnum | ResearchQuestionScalarFieldEnum[]
  }

  /**
   * ResearchProject.tags
   */
  export type ResearchProject$tagsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagInclude<ExtArgs> | null
    where?: ProjectTagWhereInput
    orderBy?: ProjectTagOrderByWithRelationInput | ProjectTagOrderByWithRelationInput[]
    cursor?: ProjectTagWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectTagScalarFieldEnum | ProjectTagScalarFieldEnum[]
  }

  /**
   * ResearchProject.activities
   */
  export type ResearchProject$activitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityInclude<ExtArgs> | null
    where?: ProjectActivityWhereInput
    orderBy?: ProjectActivityOrderByWithRelationInput | ProjectActivityOrderByWithRelationInput[]
    cursor?: ProjectActivityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectActivityScalarFieldEnum | ProjectActivityScalarFieldEnum[]
  }

  /**
   * ResearchProject without action
   */
  export type ResearchProjectDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchProject
     */
    select?: ResearchProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchProject
     */
    omit?: ResearchProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchProjectInclude<ExtArgs> | null
  }


  /**
   * Model ProjectObjective
   */

  export type AggregateProjectObjective = {
    _count: ProjectObjectiveCountAggregateOutputType | null
    _avg: ProjectObjectiveAvgAggregateOutputType | null
    _sum: ProjectObjectiveSumAggregateOutputType | null
    _min: ProjectObjectiveMinAggregateOutputType | null
    _max: ProjectObjectiveMaxAggregateOutputType | null
  }

  export type ProjectObjectiveAvgAggregateOutputType = {
    position: number | null
  }

  export type ProjectObjectiveSumAggregateOutputType = {
    position: number | null
  }

  export type ProjectObjectiveMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    title: string | null
    description: string | null
    status: $Enums.ObjectiveStatus | null
    position: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectObjectiveMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    title: string | null
    description: string | null
    status: $Enums.ObjectiveStatus | null
    position: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectObjectiveCountAggregateOutputType = {
    id: number
    projectId: number
    title: number
    description: number
    status: number
    position: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProjectObjectiveAvgAggregateInputType = {
    position?: true
  }

  export type ProjectObjectiveSumAggregateInputType = {
    position?: true
  }

  export type ProjectObjectiveMinAggregateInputType = {
    id?: true
    projectId?: true
    title?: true
    description?: true
    status?: true
    position?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectObjectiveMaxAggregateInputType = {
    id?: true
    projectId?: true
    title?: true
    description?: true
    status?: true
    position?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectObjectiveCountAggregateInputType = {
    id?: true
    projectId?: true
    title?: true
    description?: true
    status?: true
    position?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProjectObjectiveAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectObjective to aggregate.
     */
    where?: ProjectObjectiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectObjectives to fetch.
     */
    orderBy?: ProjectObjectiveOrderByWithRelationInput | ProjectObjectiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectObjectiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectObjectives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectObjectives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectObjectives
    **/
    _count?: true | ProjectObjectiveCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjectObjectiveAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjectObjectiveSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectObjectiveMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectObjectiveMaxAggregateInputType
  }

  export type GetProjectObjectiveAggregateType<T extends ProjectObjectiveAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectObjective]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectObjective[P]>
      : GetScalarType<T[P], AggregateProjectObjective[P]>
  }




  export type ProjectObjectiveGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectObjectiveWhereInput
    orderBy?: ProjectObjectiveOrderByWithAggregationInput | ProjectObjectiveOrderByWithAggregationInput[]
    by: ProjectObjectiveScalarFieldEnum[] | ProjectObjectiveScalarFieldEnum
    having?: ProjectObjectiveScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectObjectiveCountAggregateInputType | true
    _avg?: ProjectObjectiveAvgAggregateInputType
    _sum?: ProjectObjectiveSumAggregateInputType
    _min?: ProjectObjectiveMinAggregateInputType
    _max?: ProjectObjectiveMaxAggregateInputType
  }

  export type ProjectObjectiveGroupByOutputType = {
    id: string
    projectId: string
    title: string
    description: string | null
    status: $Enums.ObjectiveStatus
    position: number
    createdAt: Date
    updatedAt: Date
    _count: ProjectObjectiveCountAggregateOutputType | null
    _avg: ProjectObjectiveAvgAggregateOutputType | null
    _sum: ProjectObjectiveSumAggregateOutputType | null
    _min: ProjectObjectiveMinAggregateOutputType | null
    _max: ProjectObjectiveMaxAggregateOutputType | null
  }

  type GetProjectObjectiveGroupByPayload<T extends ProjectObjectiveGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectObjectiveGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectObjectiveGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectObjectiveGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectObjectiveGroupByOutputType[P]>
        }
      >
    >


  export type ProjectObjectiveSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    title?: boolean
    description?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectObjective"]>

  export type ProjectObjectiveSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    title?: boolean
    description?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectObjective"]>

  export type ProjectObjectiveSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    title?: boolean
    description?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectObjective"]>

  export type ProjectObjectiveSelectScalar = {
    id?: boolean
    projectId?: boolean
    title?: boolean
    description?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProjectObjectiveOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "title" | "description" | "status" | "position" | "createdAt" | "updatedAt", ExtArgs["result"]["projectObjective"]>
  export type ProjectObjectiveInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }
  export type ProjectObjectiveIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }
  export type ProjectObjectiveIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }

  export type $ProjectObjectivePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectObjective"
    objects: {
      project: Prisma.$ResearchProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      title: string
      description: string | null
      status: $Enums.ObjectiveStatus
      position: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["projectObjective"]>
    composites: {}
  }

  type ProjectObjectiveGetPayload<S extends boolean | null | undefined | ProjectObjectiveDefaultArgs> = $Result.GetResult<Prisma.$ProjectObjectivePayload, S>

  type ProjectObjectiveCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectObjectiveFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectObjectiveCountAggregateInputType | true
    }

  export interface ProjectObjectiveDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectObjective'], meta: { name: 'ProjectObjective' } }
    /**
     * Find zero or one ProjectObjective that matches the filter.
     * @param {ProjectObjectiveFindUniqueArgs} args - Arguments to find a ProjectObjective
     * @example
     * // Get one ProjectObjective
     * const projectObjective = await prisma.projectObjective.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectObjectiveFindUniqueArgs>(args: SelectSubset<T, ProjectObjectiveFindUniqueArgs<ExtArgs>>): Prisma__ProjectObjectiveClient<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProjectObjective that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectObjectiveFindUniqueOrThrowArgs} args - Arguments to find a ProjectObjective
     * @example
     * // Get one ProjectObjective
     * const projectObjective = await prisma.projectObjective.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectObjectiveFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectObjectiveFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectObjectiveClient<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectObjective that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectObjectiveFindFirstArgs} args - Arguments to find a ProjectObjective
     * @example
     * // Get one ProjectObjective
     * const projectObjective = await prisma.projectObjective.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectObjectiveFindFirstArgs>(args?: SelectSubset<T, ProjectObjectiveFindFirstArgs<ExtArgs>>): Prisma__ProjectObjectiveClient<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectObjective that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectObjectiveFindFirstOrThrowArgs} args - Arguments to find a ProjectObjective
     * @example
     * // Get one ProjectObjective
     * const projectObjective = await prisma.projectObjective.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectObjectiveFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectObjectiveFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectObjectiveClient<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProjectObjectives that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectObjectiveFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectObjectives
     * const projectObjectives = await prisma.projectObjective.findMany()
     * 
     * // Get first 10 ProjectObjectives
     * const projectObjectives = await prisma.projectObjective.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const projectObjectiveWithIdOnly = await prisma.projectObjective.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProjectObjectiveFindManyArgs>(args?: SelectSubset<T, ProjectObjectiveFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProjectObjective.
     * @param {ProjectObjectiveCreateArgs} args - Arguments to create a ProjectObjective.
     * @example
     * // Create one ProjectObjective
     * const ProjectObjective = await prisma.projectObjective.create({
     *   data: {
     *     // ... data to create a ProjectObjective
     *   }
     * })
     * 
     */
    create<T extends ProjectObjectiveCreateArgs>(args: SelectSubset<T, ProjectObjectiveCreateArgs<ExtArgs>>): Prisma__ProjectObjectiveClient<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProjectObjectives.
     * @param {ProjectObjectiveCreateManyArgs} args - Arguments to create many ProjectObjectives.
     * @example
     * // Create many ProjectObjectives
     * const projectObjective = await prisma.projectObjective.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectObjectiveCreateManyArgs>(args?: SelectSubset<T, ProjectObjectiveCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectObjectives and returns the data saved in the database.
     * @param {ProjectObjectiveCreateManyAndReturnArgs} args - Arguments to create many ProjectObjectives.
     * @example
     * // Create many ProjectObjectives
     * const projectObjective = await prisma.projectObjective.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectObjectives and only return the `id`
     * const projectObjectiveWithIdOnly = await prisma.projectObjective.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectObjectiveCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectObjectiveCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProjectObjective.
     * @param {ProjectObjectiveDeleteArgs} args - Arguments to delete one ProjectObjective.
     * @example
     * // Delete one ProjectObjective
     * const ProjectObjective = await prisma.projectObjective.delete({
     *   where: {
     *     // ... filter to delete one ProjectObjective
     *   }
     * })
     * 
     */
    delete<T extends ProjectObjectiveDeleteArgs>(args: SelectSubset<T, ProjectObjectiveDeleteArgs<ExtArgs>>): Prisma__ProjectObjectiveClient<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProjectObjective.
     * @param {ProjectObjectiveUpdateArgs} args - Arguments to update one ProjectObjective.
     * @example
     * // Update one ProjectObjective
     * const projectObjective = await prisma.projectObjective.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectObjectiveUpdateArgs>(args: SelectSubset<T, ProjectObjectiveUpdateArgs<ExtArgs>>): Prisma__ProjectObjectiveClient<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProjectObjectives.
     * @param {ProjectObjectiveDeleteManyArgs} args - Arguments to filter ProjectObjectives to delete.
     * @example
     * // Delete a few ProjectObjectives
     * const { count } = await prisma.projectObjective.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectObjectiveDeleteManyArgs>(args?: SelectSubset<T, ProjectObjectiveDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectObjectives.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectObjectiveUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectObjectives
     * const projectObjective = await prisma.projectObjective.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectObjectiveUpdateManyArgs>(args: SelectSubset<T, ProjectObjectiveUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectObjectives and returns the data updated in the database.
     * @param {ProjectObjectiveUpdateManyAndReturnArgs} args - Arguments to update many ProjectObjectives.
     * @example
     * // Update many ProjectObjectives
     * const projectObjective = await prisma.projectObjective.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProjectObjectives and only return the `id`
     * const projectObjectiveWithIdOnly = await prisma.projectObjective.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjectObjectiveUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectObjectiveUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProjectObjective.
     * @param {ProjectObjectiveUpsertArgs} args - Arguments to update or create a ProjectObjective.
     * @example
     * // Update or create a ProjectObjective
     * const projectObjective = await prisma.projectObjective.upsert({
     *   create: {
     *     // ... data to create a ProjectObjective
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectObjective we want to update
     *   }
     * })
     */
    upsert<T extends ProjectObjectiveUpsertArgs>(args: SelectSubset<T, ProjectObjectiveUpsertArgs<ExtArgs>>): Prisma__ProjectObjectiveClient<$Result.GetResult<Prisma.$ProjectObjectivePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProjectObjectives.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectObjectiveCountArgs} args - Arguments to filter ProjectObjectives to count.
     * @example
     * // Count the number of ProjectObjectives
     * const count = await prisma.projectObjective.count({
     *   where: {
     *     // ... the filter for the ProjectObjectives we want to count
     *   }
     * })
    **/
    count<T extends ProjectObjectiveCountArgs>(
      args?: Subset<T, ProjectObjectiveCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectObjectiveCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectObjective.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectObjectiveAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectObjectiveAggregateArgs>(args: Subset<T, ProjectObjectiveAggregateArgs>): Prisma.PrismaPromise<GetProjectObjectiveAggregateType<T>>

    /**
     * Group by ProjectObjective.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectObjectiveGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectObjectiveGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectObjectiveGroupByArgs['orderBy'] }
        : { orderBy?: ProjectObjectiveGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectObjectiveGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectObjectiveGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectObjective model
   */
  readonly fields: ProjectObjectiveFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectObjective.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectObjectiveClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ResearchProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ResearchProjectDefaultArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProjectObjective model
   */
  interface ProjectObjectiveFieldRefs {
    readonly id: FieldRef<"ProjectObjective", 'String'>
    readonly projectId: FieldRef<"ProjectObjective", 'String'>
    readonly title: FieldRef<"ProjectObjective", 'String'>
    readonly description: FieldRef<"ProjectObjective", 'String'>
    readonly status: FieldRef<"ProjectObjective", 'ObjectiveStatus'>
    readonly position: FieldRef<"ProjectObjective", 'Int'>
    readonly createdAt: FieldRef<"ProjectObjective", 'DateTime'>
    readonly updatedAt: FieldRef<"ProjectObjective", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectObjective findUnique
   */
  export type ProjectObjectiveFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveInclude<ExtArgs> | null
    /**
     * Filter, which ProjectObjective to fetch.
     */
    where: ProjectObjectiveWhereUniqueInput
  }

  /**
   * ProjectObjective findUniqueOrThrow
   */
  export type ProjectObjectiveFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveInclude<ExtArgs> | null
    /**
     * Filter, which ProjectObjective to fetch.
     */
    where: ProjectObjectiveWhereUniqueInput
  }

  /**
   * ProjectObjective findFirst
   */
  export type ProjectObjectiveFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveInclude<ExtArgs> | null
    /**
     * Filter, which ProjectObjective to fetch.
     */
    where?: ProjectObjectiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectObjectives to fetch.
     */
    orderBy?: ProjectObjectiveOrderByWithRelationInput | ProjectObjectiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectObjectives.
     */
    cursor?: ProjectObjectiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectObjectives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectObjectives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectObjectives.
     */
    distinct?: ProjectObjectiveScalarFieldEnum | ProjectObjectiveScalarFieldEnum[]
  }

  /**
   * ProjectObjective findFirstOrThrow
   */
  export type ProjectObjectiveFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveInclude<ExtArgs> | null
    /**
     * Filter, which ProjectObjective to fetch.
     */
    where?: ProjectObjectiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectObjectives to fetch.
     */
    orderBy?: ProjectObjectiveOrderByWithRelationInput | ProjectObjectiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectObjectives.
     */
    cursor?: ProjectObjectiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectObjectives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectObjectives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectObjectives.
     */
    distinct?: ProjectObjectiveScalarFieldEnum | ProjectObjectiveScalarFieldEnum[]
  }

  /**
   * ProjectObjective findMany
   */
  export type ProjectObjectiveFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveInclude<ExtArgs> | null
    /**
     * Filter, which ProjectObjectives to fetch.
     */
    where?: ProjectObjectiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectObjectives to fetch.
     */
    orderBy?: ProjectObjectiveOrderByWithRelationInput | ProjectObjectiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectObjectives.
     */
    cursor?: ProjectObjectiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectObjectives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectObjectives.
     */
    skip?: number
    distinct?: ProjectObjectiveScalarFieldEnum | ProjectObjectiveScalarFieldEnum[]
  }

  /**
   * ProjectObjective create
   */
  export type ProjectObjectiveCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectObjective.
     */
    data: XOR<ProjectObjectiveCreateInput, ProjectObjectiveUncheckedCreateInput>
  }

  /**
   * ProjectObjective createMany
   */
  export type ProjectObjectiveCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectObjectives.
     */
    data: ProjectObjectiveCreateManyInput | ProjectObjectiveCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectObjective createManyAndReturn
   */
  export type ProjectObjectiveCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * The data used to create many ProjectObjectives.
     */
    data: ProjectObjectiveCreateManyInput | ProjectObjectiveCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectObjective update
   */
  export type ProjectObjectiveUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectObjective.
     */
    data: XOR<ProjectObjectiveUpdateInput, ProjectObjectiveUncheckedUpdateInput>
    /**
     * Choose, which ProjectObjective to update.
     */
    where: ProjectObjectiveWhereUniqueInput
  }

  /**
   * ProjectObjective updateMany
   */
  export type ProjectObjectiveUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectObjectives.
     */
    data: XOR<ProjectObjectiveUpdateManyMutationInput, ProjectObjectiveUncheckedUpdateManyInput>
    /**
     * Filter which ProjectObjectives to update
     */
    where?: ProjectObjectiveWhereInput
    /**
     * Limit how many ProjectObjectives to update.
     */
    limit?: number
  }

  /**
   * ProjectObjective updateManyAndReturn
   */
  export type ProjectObjectiveUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * The data used to update ProjectObjectives.
     */
    data: XOR<ProjectObjectiveUpdateManyMutationInput, ProjectObjectiveUncheckedUpdateManyInput>
    /**
     * Filter which ProjectObjectives to update
     */
    where?: ProjectObjectiveWhereInput
    /**
     * Limit how many ProjectObjectives to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectObjective upsert
   */
  export type ProjectObjectiveUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectObjective to update in case it exists.
     */
    where: ProjectObjectiveWhereUniqueInput
    /**
     * In case the ProjectObjective found by the `where` argument doesn't exist, create a new ProjectObjective with this data.
     */
    create: XOR<ProjectObjectiveCreateInput, ProjectObjectiveUncheckedCreateInput>
    /**
     * In case the ProjectObjective was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectObjectiveUpdateInput, ProjectObjectiveUncheckedUpdateInput>
  }

  /**
   * ProjectObjective delete
   */
  export type ProjectObjectiveDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveInclude<ExtArgs> | null
    /**
     * Filter which ProjectObjective to delete.
     */
    where: ProjectObjectiveWhereUniqueInput
  }

  /**
   * ProjectObjective deleteMany
   */
  export type ProjectObjectiveDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectObjectives to delete
     */
    where?: ProjectObjectiveWhereInput
    /**
     * Limit how many ProjectObjectives to delete.
     */
    limit?: number
  }

  /**
   * ProjectObjective without action
   */
  export type ProjectObjectiveDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectObjective
     */
    select?: ProjectObjectiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectObjective
     */
    omit?: ProjectObjectiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectObjectiveInclude<ExtArgs> | null
  }


  /**
   * Model ResearchQuestion
   */

  export type AggregateResearchQuestion = {
    _count: ResearchQuestionCountAggregateOutputType | null
    _avg: ResearchQuestionAvgAggregateOutputType | null
    _sum: ResearchQuestionSumAggregateOutputType | null
    _min: ResearchQuestionMinAggregateOutputType | null
    _max: ResearchQuestionMaxAggregateOutputType | null
  }

  export type ResearchQuestionAvgAggregateOutputType = {
    position: number | null
  }

  export type ResearchQuestionSumAggregateOutputType = {
    position: number | null
  }

  export type ResearchQuestionMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    question: string | null
    description: string | null
    position: number | null
    status: $Enums.ResearchQuestionStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ResearchQuestionMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    question: string | null
    description: string | null
    position: number | null
    status: $Enums.ResearchQuestionStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ResearchQuestionCountAggregateOutputType = {
    id: number
    projectId: number
    question: number
    description: number
    position: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ResearchQuestionAvgAggregateInputType = {
    position?: true
  }

  export type ResearchQuestionSumAggregateInputType = {
    position?: true
  }

  export type ResearchQuestionMinAggregateInputType = {
    id?: true
    projectId?: true
    question?: true
    description?: true
    position?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ResearchQuestionMaxAggregateInputType = {
    id?: true
    projectId?: true
    question?: true
    description?: true
    position?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ResearchQuestionCountAggregateInputType = {
    id?: true
    projectId?: true
    question?: true
    description?: true
    position?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ResearchQuestionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResearchQuestion to aggregate.
     */
    where?: ResearchQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResearchQuestions to fetch.
     */
    orderBy?: ResearchQuestionOrderByWithRelationInput | ResearchQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResearchQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResearchQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResearchQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResearchQuestions
    **/
    _count?: true | ResearchQuestionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResearchQuestionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResearchQuestionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResearchQuestionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResearchQuestionMaxAggregateInputType
  }

  export type GetResearchQuestionAggregateType<T extends ResearchQuestionAggregateArgs> = {
        [P in keyof T & keyof AggregateResearchQuestion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResearchQuestion[P]>
      : GetScalarType<T[P], AggregateResearchQuestion[P]>
  }




  export type ResearchQuestionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResearchQuestionWhereInput
    orderBy?: ResearchQuestionOrderByWithAggregationInput | ResearchQuestionOrderByWithAggregationInput[]
    by: ResearchQuestionScalarFieldEnum[] | ResearchQuestionScalarFieldEnum
    having?: ResearchQuestionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResearchQuestionCountAggregateInputType | true
    _avg?: ResearchQuestionAvgAggregateInputType
    _sum?: ResearchQuestionSumAggregateInputType
    _min?: ResearchQuestionMinAggregateInputType
    _max?: ResearchQuestionMaxAggregateInputType
  }

  export type ResearchQuestionGroupByOutputType = {
    id: string
    projectId: string
    question: string
    description: string | null
    position: number
    status: $Enums.ResearchQuestionStatus
    createdAt: Date
    updatedAt: Date
    _count: ResearchQuestionCountAggregateOutputType | null
    _avg: ResearchQuestionAvgAggregateOutputType | null
    _sum: ResearchQuestionSumAggregateOutputType | null
    _min: ResearchQuestionMinAggregateOutputType | null
    _max: ResearchQuestionMaxAggregateOutputType | null
  }

  type GetResearchQuestionGroupByPayload<T extends ResearchQuestionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResearchQuestionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResearchQuestionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResearchQuestionGroupByOutputType[P]>
            : GetScalarType<T[P], ResearchQuestionGroupByOutputType[P]>
        }
      >
    >


  export type ResearchQuestionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    question?: boolean
    description?: boolean
    position?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["researchQuestion"]>

  export type ResearchQuestionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    question?: boolean
    description?: boolean
    position?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["researchQuestion"]>

  export type ResearchQuestionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    question?: boolean
    description?: boolean
    position?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["researchQuestion"]>

  export type ResearchQuestionSelectScalar = {
    id?: boolean
    projectId?: boolean
    question?: boolean
    description?: boolean
    position?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ResearchQuestionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "question" | "description" | "position" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["researchQuestion"]>
  export type ResearchQuestionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }
  export type ResearchQuestionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }
  export type ResearchQuestionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }

  export type $ResearchQuestionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResearchQuestion"
    objects: {
      project: Prisma.$ResearchProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      question: string
      description: string | null
      position: number
      status: $Enums.ResearchQuestionStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["researchQuestion"]>
    composites: {}
  }

  type ResearchQuestionGetPayload<S extends boolean | null | undefined | ResearchQuestionDefaultArgs> = $Result.GetResult<Prisma.$ResearchQuestionPayload, S>

  type ResearchQuestionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResearchQuestionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResearchQuestionCountAggregateInputType | true
    }

  export interface ResearchQuestionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResearchQuestion'], meta: { name: 'ResearchQuestion' } }
    /**
     * Find zero or one ResearchQuestion that matches the filter.
     * @param {ResearchQuestionFindUniqueArgs} args - Arguments to find a ResearchQuestion
     * @example
     * // Get one ResearchQuestion
     * const researchQuestion = await prisma.researchQuestion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResearchQuestionFindUniqueArgs>(args: SelectSubset<T, ResearchQuestionFindUniqueArgs<ExtArgs>>): Prisma__ResearchQuestionClient<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResearchQuestion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResearchQuestionFindUniqueOrThrowArgs} args - Arguments to find a ResearchQuestion
     * @example
     * // Get one ResearchQuestion
     * const researchQuestion = await prisma.researchQuestion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResearchQuestionFindUniqueOrThrowArgs>(args: SelectSubset<T, ResearchQuestionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResearchQuestionClient<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResearchQuestion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchQuestionFindFirstArgs} args - Arguments to find a ResearchQuestion
     * @example
     * // Get one ResearchQuestion
     * const researchQuestion = await prisma.researchQuestion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResearchQuestionFindFirstArgs>(args?: SelectSubset<T, ResearchQuestionFindFirstArgs<ExtArgs>>): Prisma__ResearchQuestionClient<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResearchQuestion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchQuestionFindFirstOrThrowArgs} args - Arguments to find a ResearchQuestion
     * @example
     * // Get one ResearchQuestion
     * const researchQuestion = await prisma.researchQuestion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResearchQuestionFindFirstOrThrowArgs>(args?: SelectSubset<T, ResearchQuestionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResearchQuestionClient<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResearchQuestions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchQuestionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResearchQuestions
     * const researchQuestions = await prisma.researchQuestion.findMany()
     * 
     * // Get first 10 ResearchQuestions
     * const researchQuestions = await prisma.researchQuestion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const researchQuestionWithIdOnly = await prisma.researchQuestion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResearchQuestionFindManyArgs>(args?: SelectSubset<T, ResearchQuestionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResearchQuestion.
     * @param {ResearchQuestionCreateArgs} args - Arguments to create a ResearchQuestion.
     * @example
     * // Create one ResearchQuestion
     * const ResearchQuestion = await prisma.researchQuestion.create({
     *   data: {
     *     // ... data to create a ResearchQuestion
     *   }
     * })
     * 
     */
    create<T extends ResearchQuestionCreateArgs>(args: SelectSubset<T, ResearchQuestionCreateArgs<ExtArgs>>): Prisma__ResearchQuestionClient<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResearchQuestions.
     * @param {ResearchQuestionCreateManyArgs} args - Arguments to create many ResearchQuestions.
     * @example
     * // Create many ResearchQuestions
     * const researchQuestion = await prisma.researchQuestion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResearchQuestionCreateManyArgs>(args?: SelectSubset<T, ResearchQuestionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ResearchQuestions and returns the data saved in the database.
     * @param {ResearchQuestionCreateManyAndReturnArgs} args - Arguments to create many ResearchQuestions.
     * @example
     * // Create many ResearchQuestions
     * const researchQuestion = await prisma.researchQuestion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ResearchQuestions and only return the `id`
     * const researchQuestionWithIdOnly = await prisma.researchQuestion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResearchQuestionCreateManyAndReturnArgs>(args?: SelectSubset<T, ResearchQuestionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ResearchQuestion.
     * @param {ResearchQuestionDeleteArgs} args - Arguments to delete one ResearchQuestion.
     * @example
     * // Delete one ResearchQuestion
     * const ResearchQuestion = await prisma.researchQuestion.delete({
     *   where: {
     *     // ... filter to delete one ResearchQuestion
     *   }
     * })
     * 
     */
    delete<T extends ResearchQuestionDeleteArgs>(args: SelectSubset<T, ResearchQuestionDeleteArgs<ExtArgs>>): Prisma__ResearchQuestionClient<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResearchQuestion.
     * @param {ResearchQuestionUpdateArgs} args - Arguments to update one ResearchQuestion.
     * @example
     * // Update one ResearchQuestion
     * const researchQuestion = await prisma.researchQuestion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResearchQuestionUpdateArgs>(args: SelectSubset<T, ResearchQuestionUpdateArgs<ExtArgs>>): Prisma__ResearchQuestionClient<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResearchQuestions.
     * @param {ResearchQuestionDeleteManyArgs} args - Arguments to filter ResearchQuestions to delete.
     * @example
     * // Delete a few ResearchQuestions
     * const { count } = await prisma.researchQuestion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResearchQuestionDeleteManyArgs>(args?: SelectSubset<T, ResearchQuestionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResearchQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchQuestionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResearchQuestions
     * const researchQuestion = await prisma.researchQuestion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResearchQuestionUpdateManyArgs>(args: SelectSubset<T, ResearchQuestionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResearchQuestions and returns the data updated in the database.
     * @param {ResearchQuestionUpdateManyAndReturnArgs} args - Arguments to update many ResearchQuestions.
     * @example
     * // Update many ResearchQuestions
     * const researchQuestion = await prisma.researchQuestion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ResearchQuestions and only return the `id`
     * const researchQuestionWithIdOnly = await prisma.researchQuestion.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ResearchQuestionUpdateManyAndReturnArgs>(args: SelectSubset<T, ResearchQuestionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ResearchQuestion.
     * @param {ResearchQuestionUpsertArgs} args - Arguments to update or create a ResearchQuestion.
     * @example
     * // Update or create a ResearchQuestion
     * const researchQuestion = await prisma.researchQuestion.upsert({
     *   create: {
     *     // ... data to create a ResearchQuestion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResearchQuestion we want to update
     *   }
     * })
     */
    upsert<T extends ResearchQuestionUpsertArgs>(args: SelectSubset<T, ResearchQuestionUpsertArgs<ExtArgs>>): Prisma__ResearchQuestionClient<$Result.GetResult<Prisma.$ResearchQuestionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResearchQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchQuestionCountArgs} args - Arguments to filter ResearchQuestions to count.
     * @example
     * // Count the number of ResearchQuestions
     * const count = await prisma.researchQuestion.count({
     *   where: {
     *     // ... the filter for the ResearchQuestions we want to count
     *   }
     * })
    **/
    count<T extends ResearchQuestionCountArgs>(
      args?: Subset<T, ResearchQuestionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResearchQuestionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResearchQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchQuestionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ResearchQuestionAggregateArgs>(args: Subset<T, ResearchQuestionAggregateArgs>): Prisma.PrismaPromise<GetResearchQuestionAggregateType<T>>

    /**
     * Group by ResearchQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResearchQuestionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ResearchQuestionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResearchQuestionGroupByArgs['orderBy'] }
        : { orderBy?: ResearchQuestionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ResearchQuestionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResearchQuestionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResearchQuestion model
   */
  readonly fields: ResearchQuestionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResearchQuestion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResearchQuestionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ResearchProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ResearchProjectDefaultArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ResearchQuestion model
   */
  interface ResearchQuestionFieldRefs {
    readonly id: FieldRef<"ResearchQuestion", 'String'>
    readonly projectId: FieldRef<"ResearchQuestion", 'String'>
    readonly question: FieldRef<"ResearchQuestion", 'String'>
    readonly description: FieldRef<"ResearchQuestion", 'String'>
    readonly position: FieldRef<"ResearchQuestion", 'Int'>
    readonly status: FieldRef<"ResearchQuestion", 'ResearchQuestionStatus'>
    readonly createdAt: FieldRef<"ResearchQuestion", 'DateTime'>
    readonly updatedAt: FieldRef<"ResearchQuestion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResearchQuestion findUnique
   */
  export type ResearchQuestionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionInclude<ExtArgs> | null
    /**
     * Filter, which ResearchQuestion to fetch.
     */
    where: ResearchQuestionWhereUniqueInput
  }

  /**
   * ResearchQuestion findUniqueOrThrow
   */
  export type ResearchQuestionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionInclude<ExtArgs> | null
    /**
     * Filter, which ResearchQuestion to fetch.
     */
    where: ResearchQuestionWhereUniqueInput
  }

  /**
   * ResearchQuestion findFirst
   */
  export type ResearchQuestionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionInclude<ExtArgs> | null
    /**
     * Filter, which ResearchQuestion to fetch.
     */
    where?: ResearchQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResearchQuestions to fetch.
     */
    orderBy?: ResearchQuestionOrderByWithRelationInput | ResearchQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResearchQuestions.
     */
    cursor?: ResearchQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResearchQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResearchQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResearchQuestions.
     */
    distinct?: ResearchQuestionScalarFieldEnum | ResearchQuestionScalarFieldEnum[]
  }

  /**
   * ResearchQuestion findFirstOrThrow
   */
  export type ResearchQuestionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionInclude<ExtArgs> | null
    /**
     * Filter, which ResearchQuestion to fetch.
     */
    where?: ResearchQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResearchQuestions to fetch.
     */
    orderBy?: ResearchQuestionOrderByWithRelationInput | ResearchQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResearchQuestions.
     */
    cursor?: ResearchQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResearchQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResearchQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResearchQuestions.
     */
    distinct?: ResearchQuestionScalarFieldEnum | ResearchQuestionScalarFieldEnum[]
  }

  /**
   * ResearchQuestion findMany
   */
  export type ResearchQuestionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionInclude<ExtArgs> | null
    /**
     * Filter, which ResearchQuestions to fetch.
     */
    where?: ResearchQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResearchQuestions to fetch.
     */
    orderBy?: ResearchQuestionOrderByWithRelationInput | ResearchQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResearchQuestions.
     */
    cursor?: ResearchQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResearchQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResearchQuestions.
     */
    skip?: number
    distinct?: ResearchQuestionScalarFieldEnum | ResearchQuestionScalarFieldEnum[]
  }

  /**
   * ResearchQuestion create
   */
  export type ResearchQuestionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionInclude<ExtArgs> | null
    /**
     * The data needed to create a ResearchQuestion.
     */
    data: XOR<ResearchQuestionCreateInput, ResearchQuestionUncheckedCreateInput>
  }

  /**
   * ResearchQuestion createMany
   */
  export type ResearchQuestionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResearchQuestions.
     */
    data: ResearchQuestionCreateManyInput | ResearchQuestionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResearchQuestion createManyAndReturn
   */
  export type ResearchQuestionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * The data used to create many ResearchQuestions.
     */
    data: ResearchQuestionCreateManyInput | ResearchQuestionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResearchQuestion update
   */
  export type ResearchQuestionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionInclude<ExtArgs> | null
    /**
     * The data needed to update a ResearchQuestion.
     */
    data: XOR<ResearchQuestionUpdateInput, ResearchQuestionUncheckedUpdateInput>
    /**
     * Choose, which ResearchQuestion to update.
     */
    where: ResearchQuestionWhereUniqueInput
  }

  /**
   * ResearchQuestion updateMany
   */
  export type ResearchQuestionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResearchQuestions.
     */
    data: XOR<ResearchQuestionUpdateManyMutationInput, ResearchQuestionUncheckedUpdateManyInput>
    /**
     * Filter which ResearchQuestions to update
     */
    where?: ResearchQuestionWhereInput
    /**
     * Limit how many ResearchQuestions to update.
     */
    limit?: number
  }

  /**
   * ResearchQuestion updateManyAndReturn
   */
  export type ResearchQuestionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * The data used to update ResearchQuestions.
     */
    data: XOR<ResearchQuestionUpdateManyMutationInput, ResearchQuestionUncheckedUpdateManyInput>
    /**
     * Filter which ResearchQuestions to update
     */
    where?: ResearchQuestionWhereInput
    /**
     * Limit how many ResearchQuestions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ResearchQuestion upsert
   */
  export type ResearchQuestionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionInclude<ExtArgs> | null
    /**
     * The filter to search for the ResearchQuestion to update in case it exists.
     */
    where: ResearchQuestionWhereUniqueInput
    /**
     * In case the ResearchQuestion found by the `where` argument doesn't exist, create a new ResearchQuestion with this data.
     */
    create: XOR<ResearchQuestionCreateInput, ResearchQuestionUncheckedCreateInput>
    /**
     * In case the ResearchQuestion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResearchQuestionUpdateInput, ResearchQuestionUncheckedUpdateInput>
  }

  /**
   * ResearchQuestion delete
   */
  export type ResearchQuestionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionInclude<ExtArgs> | null
    /**
     * Filter which ResearchQuestion to delete.
     */
    where: ResearchQuestionWhereUniqueInput
  }

  /**
   * ResearchQuestion deleteMany
   */
  export type ResearchQuestionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResearchQuestions to delete
     */
    where?: ResearchQuestionWhereInput
    /**
     * Limit how many ResearchQuestions to delete.
     */
    limit?: number
  }

  /**
   * ResearchQuestion without action
   */
  export type ResearchQuestionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResearchQuestion
     */
    select?: ResearchQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResearchQuestion
     */
    omit?: ResearchQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResearchQuestionInclude<ExtArgs> | null
  }


  /**
   * Model ProjectTag
   */

  export type AggregateProjectTag = {
    _count: ProjectTagCountAggregateOutputType | null
    _min: ProjectTagMinAggregateOutputType | null
    _max: ProjectTagMaxAggregateOutputType | null
  }

  export type ProjectTagMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    name: string | null
    normalizedName: string | null
    createdAt: Date | null
  }

  export type ProjectTagMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    name: string | null
    normalizedName: string | null
    createdAt: Date | null
  }

  export type ProjectTagCountAggregateOutputType = {
    id: number
    projectId: number
    name: number
    normalizedName: number
    createdAt: number
    _all: number
  }


  export type ProjectTagMinAggregateInputType = {
    id?: true
    projectId?: true
    name?: true
    normalizedName?: true
    createdAt?: true
  }

  export type ProjectTagMaxAggregateInputType = {
    id?: true
    projectId?: true
    name?: true
    normalizedName?: true
    createdAt?: true
  }

  export type ProjectTagCountAggregateInputType = {
    id?: true
    projectId?: true
    name?: true
    normalizedName?: true
    createdAt?: true
    _all?: true
  }

  export type ProjectTagAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectTag to aggregate.
     */
    where?: ProjectTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectTags to fetch.
     */
    orderBy?: ProjectTagOrderByWithRelationInput | ProjectTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectTags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectTags
    **/
    _count?: true | ProjectTagCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectTagMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectTagMaxAggregateInputType
  }

  export type GetProjectTagAggregateType<T extends ProjectTagAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectTag]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectTag[P]>
      : GetScalarType<T[P], AggregateProjectTag[P]>
  }




  export type ProjectTagGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectTagWhereInput
    orderBy?: ProjectTagOrderByWithAggregationInput | ProjectTagOrderByWithAggregationInput[]
    by: ProjectTagScalarFieldEnum[] | ProjectTagScalarFieldEnum
    having?: ProjectTagScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectTagCountAggregateInputType | true
    _min?: ProjectTagMinAggregateInputType
    _max?: ProjectTagMaxAggregateInputType
  }

  export type ProjectTagGroupByOutputType = {
    id: string
    projectId: string
    name: string
    normalizedName: string
    createdAt: Date
    _count: ProjectTagCountAggregateOutputType | null
    _min: ProjectTagMinAggregateOutputType | null
    _max: ProjectTagMaxAggregateOutputType | null
  }

  type GetProjectTagGroupByPayload<T extends ProjectTagGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectTagGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectTagGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectTagGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectTagGroupByOutputType[P]>
        }
      >
    >


  export type ProjectTagSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    name?: boolean
    normalizedName?: boolean
    createdAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectTag"]>

  export type ProjectTagSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    name?: boolean
    normalizedName?: boolean
    createdAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectTag"]>

  export type ProjectTagSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    name?: boolean
    normalizedName?: boolean
    createdAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectTag"]>

  export type ProjectTagSelectScalar = {
    id?: boolean
    projectId?: boolean
    name?: boolean
    normalizedName?: boolean
    createdAt?: boolean
  }

  export type ProjectTagOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "name" | "normalizedName" | "createdAt", ExtArgs["result"]["projectTag"]>
  export type ProjectTagInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }
  export type ProjectTagIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }
  export type ProjectTagIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }

  export type $ProjectTagPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectTag"
    objects: {
      project: Prisma.$ResearchProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      name: string
      normalizedName: string
      createdAt: Date
    }, ExtArgs["result"]["projectTag"]>
    composites: {}
  }

  type ProjectTagGetPayload<S extends boolean | null | undefined | ProjectTagDefaultArgs> = $Result.GetResult<Prisma.$ProjectTagPayload, S>

  type ProjectTagCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectTagFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectTagCountAggregateInputType | true
    }

  export interface ProjectTagDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectTag'], meta: { name: 'ProjectTag' } }
    /**
     * Find zero or one ProjectTag that matches the filter.
     * @param {ProjectTagFindUniqueArgs} args - Arguments to find a ProjectTag
     * @example
     * // Get one ProjectTag
     * const projectTag = await prisma.projectTag.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectTagFindUniqueArgs>(args: SelectSubset<T, ProjectTagFindUniqueArgs<ExtArgs>>): Prisma__ProjectTagClient<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProjectTag that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectTagFindUniqueOrThrowArgs} args - Arguments to find a ProjectTag
     * @example
     * // Get one ProjectTag
     * const projectTag = await prisma.projectTag.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectTagFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectTagFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectTagClient<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectTag that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTagFindFirstArgs} args - Arguments to find a ProjectTag
     * @example
     * // Get one ProjectTag
     * const projectTag = await prisma.projectTag.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectTagFindFirstArgs>(args?: SelectSubset<T, ProjectTagFindFirstArgs<ExtArgs>>): Prisma__ProjectTagClient<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectTag that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTagFindFirstOrThrowArgs} args - Arguments to find a ProjectTag
     * @example
     * // Get one ProjectTag
     * const projectTag = await prisma.projectTag.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectTagFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectTagFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectTagClient<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProjectTags that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTagFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectTags
     * const projectTags = await prisma.projectTag.findMany()
     * 
     * // Get first 10 ProjectTags
     * const projectTags = await prisma.projectTag.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const projectTagWithIdOnly = await prisma.projectTag.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProjectTagFindManyArgs>(args?: SelectSubset<T, ProjectTagFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProjectTag.
     * @param {ProjectTagCreateArgs} args - Arguments to create a ProjectTag.
     * @example
     * // Create one ProjectTag
     * const ProjectTag = await prisma.projectTag.create({
     *   data: {
     *     // ... data to create a ProjectTag
     *   }
     * })
     * 
     */
    create<T extends ProjectTagCreateArgs>(args: SelectSubset<T, ProjectTagCreateArgs<ExtArgs>>): Prisma__ProjectTagClient<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProjectTags.
     * @param {ProjectTagCreateManyArgs} args - Arguments to create many ProjectTags.
     * @example
     * // Create many ProjectTags
     * const projectTag = await prisma.projectTag.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectTagCreateManyArgs>(args?: SelectSubset<T, ProjectTagCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectTags and returns the data saved in the database.
     * @param {ProjectTagCreateManyAndReturnArgs} args - Arguments to create many ProjectTags.
     * @example
     * // Create many ProjectTags
     * const projectTag = await prisma.projectTag.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectTags and only return the `id`
     * const projectTagWithIdOnly = await prisma.projectTag.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectTagCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectTagCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProjectTag.
     * @param {ProjectTagDeleteArgs} args - Arguments to delete one ProjectTag.
     * @example
     * // Delete one ProjectTag
     * const ProjectTag = await prisma.projectTag.delete({
     *   where: {
     *     // ... filter to delete one ProjectTag
     *   }
     * })
     * 
     */
    delete<T extends ProjectTagDeleteArgs>(args: SelectSubset<T, ProjectTagDeleteArgs<ExtArgs>>): Prisma__ProjectTagClient<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProjectTag.
     * @param {ProjectTagUpdateArgs} args - Arguments to update one ProjectTag.
     * @example
     * // Update one ProjectTag
     * const projectTag = await prisma.projectTag.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectTagUpdateArgs>(args: SelectSubset<T, ProjectTagUpdateArgs<ExtArgs>>): Prisma__ProjectTagClient<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProjectTags.
     * @param {ProjectTagDeleteManyArgs} args - Arguments to filter ProjectTags to delete.
     * @example
     * // Delete a few ProjectTags
     * const { count } = await prisma.projectTag.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectTagDeleteManyArgs>(args?: SelectSubset<T, ProjectTagDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectTags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTagUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectTags
     * const projectTag = await prisma.projectTag.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectTagUpdateManyArgs>(args: SelectSubset<T, ProjectTagUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectTags and returns the data updated in the database.
     * @param {ProjectTagUpdateManyAndReturnArgs} args - Arguments to update many ProjectTags.
     * @example
     * // Update many ProjectTags
     * const projectTag = await prisma.projectTag.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProjectTags and only return the `id`
     * const projectTagWithIdOnly = await prisma.projectTag.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjectTagUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectTagUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProjectTag.
     * @param {ProjectTagUpsertArgs} args - Arguments to update or create a ProjectTag.
     * @example
     * // Update or create a ProjectTag
     * const projectTag = await prisma.projectTag.upsert({
     *   create: {
     *     // ... data to create a ProjectTag
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectTag we want to update
     *   }
     * })
     */
    upsert<T extends ProjectTagUpsertArgs>(args: SelectSubset<T, ProjectTagUpsertArgs<ExtArgs>>): Prisma__ProjectTagClient<$Result.GetResult<Prisma.$ProjectTagPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProjectTags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTagCountArgs} args - Arguments to filter ProjectTags to count.
     * @example
     * // Count the number of ProjectTags
     * const count = await prisma.projectTag.count({
     *   where: {
     *     // ... the filter for the ProjectTags we want to count
     *   }
     * })
    **/
    count<T extends ProjectTagCountArgs>(
      args?: Subset<T, ProjectTagCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectTagCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectTag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTagAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectTagAggregateArgs>(args: Subset<T, ProjectTagAggregateArgs>): Prisma.PrismaPromise<GetProjectTagAggregateType<T>>

    /**
     * Group by ProjectTag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTagGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectTagGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectTagGroupByArgs['orderBy'] }
        : { orderBy?: ProjectTagGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectTagGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectTagGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectTag model
   */
  readonly fields: ProjectTagFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectTag.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectTagClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ResearchProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ResearchProjectDefaultArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProjectTag model
   */
  interface ProjectTagFieldRefs {
    readonly id: FieldRef<"ProjectTag", 'String'>
    readonly projectId: FieldRef<"ProjectTag", 'String'>
    readonly name: FieldRef<"ProjectTag", 'String'>
    readonly normalizedName: FieldRef<"ProjectTag", 'String'>
    readonly createdAt: FieldRef<"ProjectTag", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectTag findUnique
   */
  export type ProjectTagFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagInclude<ExtArgs> | null
    /**
     * Filter, which ProjectTag to fetch.
     */
    where: ProjectTagWhereUniqueInput
  }

  /**
   * ProjectTag findUniqueOrThrow
   */
  export type ProjectTagFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagInclude<ExtArgs> | null
    /**
     * Filter, which ProjectTag to fetch.
     */
    where: ProjectTagWhereUniqueInput
  }

  /**
   * ProjectTag findFirst
   */
  export type ProjectTagFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagInclude<ExtArgs> | null
    /**
     * Filter, which ProjectTag to fetch.
     */
    where?: ProjectTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectTags to fetch.
     */
    orderBy?: ProjectTagOrderByWithRelationInput | ProjectTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectTags.
     */
    cursor?: ProjectTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectTags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectTags.
     */
    distinct?: ProjectTagScalarFieldEnum | ProjectTagScalarFieldEnum[]
  }

  /**
   * ProjectTag findFirstOrThrow
   */
  export type ProjectTagFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagInclude<ExtArgs> | null
    /**
     * Filter, which ProjectTag to fetch.
     */
    where?: ProjectTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectTags to fetch.
     */
    orderBy?: ProjectTagOrderByWithRelationInput | ProjectTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectTags.
     */
    cursor?: ProjectTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectTags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectTags.
     */
    distinct?: ProjectTagScalarFieldEnum | ProjectTagScalarFieldEnum[]
  }

  /**
   * ProjectTag findMany
   */
  export type ProjectTagFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagInclude<ExtArgs> | null
    /**
     * Filter, which ProjectTags to fetch.
     */
    where?: ProjectTagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectTags to fetch.
     */
    orderBy?: ProjectTagOrderByWithRelationInput | ProjectTagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectTags.
     */
    cursor?: ProjectTagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectTags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectTags.
     */
    skip?: number
    distinct?: ProjectTagScalarFieldEnum | ProjectTagScalarFieldEnum[]
  }

  /**
   * ProjectTag create
   */
  export type ProjectTagCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectTag.
     */
    data: XOR<ProjectTagCreateInput, ProjectTagUncheckedCreateInput>
  }

  /**
   * ProjectTag createMany
   */
  export type ProjectTagCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectTags.
     */
    data: ProjectTagCreateManyInput | ProjectTagCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectTag createManyAndReturn
   */
  export type ProjectTagCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * The data used to create many ProjectTags.
     */
    data: ProjectTagCreateManyInput | ProjectTagCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectTag update
   */
  export type ProjectTagUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectTag.
     */
    data: XOR<ProjectTagUpdateInput, ProjectTagUncheckedUpdateInput>
    /**
     * Choose, which ProjectTag to update.
     */
    where: ProjectTagWhereUniqueInput
  }

  /**
   * ProjectTag updateMany
   */
  export type ProjectTagUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectTags.
     */
    data: XOR<ProjectTagUpdateManyMutationInput, ProjectTagUncheckedUpdateManyInput>
    /**
     * Filter which ProjectTags to update
     */
    where?: ProjectTagWhereInput
    /**
     * Limit how many ProjectTags to update.
     */
    limit?: number
  }

  /**
   * ProjectTag updateManyAndReturn
   */
  export type ProjectTagUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * The data used to update ProjectTags.
     */
    data: XOR<ProjectTagUpdateManyMutationInput, ProjectTagUncheckedUpdateManyInput>
    /**
     * Filter which ProjectTags to update
     */
    where?: ProjectTagWhereInput
    /**
     * Limit how many ProjectTags to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectTag upsert
   */
  export type ProjectTagUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectTag to update in case it exists.
     */
    where: ProjectTagWhereUniqueInput
    /**
     * In case the ProjectTag found by the `where` argument doesn't exist, create a new ProjectTag with this data.
     */
    create: XOR<ProjectTagCreateInput, ProjectTagUncheckedCreateInput>
    /**
     * In case the ProjectTag was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectTagUpdateInput, ProjectTagUncheckedUpdateInput>
  }

  /**
   * ProjectTag delete
   */
  export type ProjectTagDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagInclude<ExtArgs> | null
    /**
     * Filter which ProjectTag to delete.
     */
    where: ProjectTagWhereUniqueInput
  }

  /**
   * ProjectTag deleteMany
   */
  export type ProjectTagDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectTags to delete
     */
    where?: ProjectTagWhereInput
    /**
     * Limit how many ProjectTags to delete.
     */
    limit?: number
  }

  /**
   * ProjectTag without action
   */
  export type ProjectTagDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTag
     */
    select?: ProjectTagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectTag
     */
    omit?: ProjectTagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTagInclude<ExtArgs> | null
  }


  /**
   * Model ProjectActivity
   */

  export type AggregateProjectActivity = {
    _count: ProjectActivityCountAggregateOutputType | null
    _min: ProjectActivityMinAggregateOutputType | null
    _max: ProjectActivityMaxAggregateOutputType | null
  }

  export type ProjectActivityMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    userId: string | null
    activityType: $Enums.ProjectActivityType | null
    description: string | null
    createdAt: Date | null
  }

  export type ProjectActivityMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    userId: string | null
    activityType: $Enums.ProjectActivityType | null
    description: string | null
    createdAt: Date | null
  }

  export type ProjectActivityCountAggregateOutputType = {
    id: number
    projectId: number
    userId: number
    activityType: number
    description: number
    metadata: number
    createdAt: number
    _all: number
  }


  export type ProjectActivityMinAggregateInputType = {
    id?: true
    projectId?: true
    userId?: true
    activityType?: true
    description?: true
    createdAt?: true
  }

  export type ProjectActivityMaxAggregateInputType = {
    id?: true
    projectId?: true
    userId?: true
    activityType?: true
    description?: true
    createdAt?: true
  }

  export type ProjectActivityCountAggregateInputType = {
    id?: true
    projectId?: true
    userId?: true
    activityType?: true
    description?: true
    metadata?: true
    createdAt?: true
    _all?: true
  }

  export type ProjectActivityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectActivity to aggregate.
     */
    where?: ProjectActivityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectActivities to fetch.
     */
    orderBy?: ProjectActivityOrderByWithRelationInput | ProjectActivityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectActivityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectActivities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectActivities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectActivities
    **/
    _count?: true | ProjectActivityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectActivityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectActivityMaxAggregateInputType
  }

  export type GetProjectActivityAggregateType<T extends ProjectActivityAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectActivity]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectActivity[P]>
      : GetScalarType<T[P], AggregateProjectActivity[P]>
  }




  export type ProjectActivityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectActivityWhereInput
    orderBy?: ProjectActivityOrderByWithAggregationInput | ProjectActivityOrderByWithAggregationInput[]
    by: ProjectActivityScalarFieldEnum[] | ProjectActivityScalarFieldEnum
    having?: ProjectActivityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectActivityCountAggregateInputType | true
    _min?: ProjectActivityMinAggregateInputType
    _max?: ProjectActivityMaxAggregateInputType
  }

  export type ProjectActivityGroupByOutputType = {
    id: string
    projectId: string
    userId: string
    activityType: $Enums.ProjectActivityType
    description: string
    metadata: JsonValue | null
    createdAt: Date
    _count: ProjectActivityCountAggregateOutputType | null
    _min: ProjectActivityMinAggregateOutputType | null
    _max: ProjectActivityMaxAggregateOutputType | null
  }

  type GetProjectActivityGroupByPayload<T extends ProjectActivityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectActivityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectActivityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectActivityGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectActivityGroupByOutputType[P]>
        }
      >
    >


  export type ProjectActivitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    userId?: boolean
    activityType?: boolean
    description?: boolean
    metadata?: boolean
    createdAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectActivity"]>

  export type ProjectActivitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    userId?: boolean
    activityType?: boolean
    description?: boolean
    metadata?: boolean
    createdAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectActivity"]>

  export type ProjectActivitySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    userId?: boolean
    activityType?: boolean
    description?: boolean
    metadata?: boolean
    createdAt?: boolean
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectActivity"]>

  export type ProjectActivitySelectScalar = {
    id?: boolean
    projectId?: boolean
    userId?: boolean
    activityType?: boolean
    description?: boolean
    metadata?: boolean
    createdAt?: boolean
  }

  export type ProjectActivityOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "userId" | "activityType" | "description" | "metadata" | "createdAt", ExtArgs["result"]["projectActivity"]>
  export type ProjectActivityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }
  export type ProjectActivityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }
  export type ProjectActivityIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ResearchProjectDefaultArgs<ExtArgs>
  }

  export type $ProjectActivityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectActivity"
    objects: {
      project: Prisma.$ResearchProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      userId: string
      activityType: $Enums.ProjectActivityType
      description: string
      metadata: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["projectActivity"]>
    composites: {}
  }

  type ProjectActivityGetPayload<S extends boolean | null | undefined | ProjectActivityDefaultArgs> = $Result.GetResult<Prisma.$ProjectActivityPayload, S>

  type ProjectActivityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectActivityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectActivityCountAggregateInputType | true
    }

  export interface ProjectActivityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectActivity'], meta: { name: 'ProjectActivity' } }
    /**
     * Find zero or one ProjectActivity that matches the filter.
     * @param {ProjectActivityFindUniqueArgs} args - Arguments to find a ProjectActivity
     * @example
     * // Get one ProjectActivity
     * const projectActivity = await prisma.projectActivity.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectActivityFindUniqueArgs>(args: SelectSubset<T, ProjectActivityFindUniqueArgs<ExtArgs>>): Prisma__ProjectActivityClient<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProjectActivity that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectActivityFindUniqueOrThrowArgs} args - Arguments to find a ProjectActivity
     * @example
     * // Get one ProjectActivity
     * const projectActivity = await prisma.projectActivity.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectActivityFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectActivityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectActivityClient<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectActivity that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectActivityFindFirstArgs} args - Arguments to find a ProjectActivity
     * @example
     * // Get one ProjectActivity
     * const projectActivity = await prisma.projectActivity.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectActivityFindFirstArgs>(args?: SelectSubset<T, ProjectActivityFindFirstArgs<ExtArgs>>): Prisma__ProjectActivityClient<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectActivity that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectActivityFindFirstOrThrowArgs} args - Arguments to find a ProjectActivity
     * @example
     * // Get one ProjectActivity
     * const projectActivity = await prisma.projectActivity.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectActivityFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectActivityFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectActivityClient<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProjectActivities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectActivityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectActivities
     * const projectActivities = await prisma.projectActivity.findMany()
     * 
     * // Get first 10 ProjectActivities
     * const projectActivities = await prisma.projectActivity.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const projectActivityWithIdOnly = await prisma.projectActivity.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProjectActivityFindManyArgs>(args?: SelectSubset<T, ProjectActivityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProjectActivity.
     * @param {ProjectActivityCreateArgs} args - Arguments to create a ProjectActivity.
     * @example
     * // Create one ProjectActivity
     * const ProjectActivity = await prisma.projectActivity.create({
     *   data: {
     *     // ... data to create a ProjectActivity
     *   }
     * })
     * 
     */
    create<T extends ProjectActivityCreateArgs>(args: SelectSubset<T, ProjectActivityCreateArgs<ExtArgs>>): Prisma__ProjectActivityClient<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProjectActivities.
     * @param {ProjectActivityCreateManyArgs} args - Arguments to create many ProjectActivities.
     * @example
     * // Create many ProjectActivities
     * const projectActivity = await prisma.projectActivity.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectActivityCreateManyArgs>(args?: SelectSubset<T, ProjectActivityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectActivities and returns the data saved in the database.
     * @param {ProjectActivityCreateManyAndReturnArgs} args - Arguments to create many ProjectActivities.
     * @example
     * // Create many ProjectActivities
     * const projectActivity = await prisma.projectActivity.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectActivities and only return the `id`
     * const projectActivityWithIdOnly = await prisma.projectActivity.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectActivityCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectActivityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProjectActivity.
     * @param {ProjectActivityDeleteArgs} args - Arguments to delete one ProjectActivity.
     * @example
     * // Delete one ProjectActivity
     * const ProjectActivity = await prisma.projectActivity.delete({
     *   where: {
     *     // ... filter to delete one ProjectActivity
     *   }
     * })
     * 
     */
    delete<T extends ProjectActivityDeleteArgs>(args: SelectSubset<T, ProjectActivityDeleteArgs<ExtArgs>>): Prisma__ProjectActivityClient<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProjectActivity.
     * @param {ProjectActivityUpdateArgs} args - Arguments to update one ProjectActivity.
     * @example
     * // Update one ProjectActivity
     * const projectActivity = await prisma.projectActivity.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectActivityUpdateArgs>(args: SelectSubset<T, ProjectActivityUpdateArgs<ExtArgs>>): Prisma__ProjectActivityClient<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProjectActivities.
     * @param {ProjectActivityDeleteManyArgs} args - Arguments to filter ProjectActivities to delete.
     * @example
     * // Delete a few ProjectActivities
     * const { count } = await prisma.projectActivity.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectActivityDeleteManyArgs>(args?: SelectSubset<T, ProjectActivityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectActivities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectActivityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectActivities
     * const projectActivity = await prisma.projectActivity.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectActivityUpdateManyArgs>(args: SelectSubset<T, ProjectActivityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectActivities and returns the data updated in the database.
     * @param {ProjectActivityUpdateManyAndReturnArgs} args - Arguments to update many ProjectActivities.
     * @example
     * // Update many ProjectActivities
     * const projectActivity = await prisma.projectActivity.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProjectActivities and only return the `id`
     * const projectActivityWithIdOnly = await prisma.projectActivity.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjectActivityUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectActivityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProjectActivity.
     * @param {ProjectActivityUpsertArgs} args - Arguments to update or create a ProjectActivity.
     * @example
     * // Update or create a ProjectActivity
     * const projectActivity = await prisma.projectActivity.upsert({
     *   create: {
     *     // ... data to create a ProjectActivity
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectActivity we want to update
     *   }
     * })
     */
    upsert<T extends ProjectActivityUpsertArgs>(args: SelectSubset<T, ProjectActivityUpsertArgs<ExtArgs>>): Prisma__ProjectActivityClient<$Result.GetResult<Prisma.$ProjectActivityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProjectActivities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectActivityCountArgs} args - Arguments to filter ProjectActivities to count.
     * @example
     * // Count the number of ProjectActivities
     * const count = await prisma.projectActivity.count({
     *   where: {
     *     // ... the filter for the ProjectActivities we want to count
     *   }
     * })
    **/
    count<T extends ProjectActivityCountArgs>(
      args?: Subset<T, ProjectActivityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectActivityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectActivity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectActivityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectActivityAggregateArgs>(args: Subset<T, ProjectActivityAggregateArgs>): Prisma.PrismaPromise<GetProjectActivityAggregateType<T>>

    /**
     * Group by ProjectActivity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectActivityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectActivityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectActivityGroupByArgs['orderBy'] }
        : { orderBy?: ProjectActivityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectActivityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectActivityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectActivity model
   */
  readonly fields: ProjectActivityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectActivity.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectActivityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ResearchProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ResearchProjectDefaultArgs<ExtArgs>>): Prisma__ResearchProjectClient<$Result.GetResult<Prisma.$ResearchProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProjectActivity model
   */
  interface ProjectActivityFieldRefs {
    readonly id: FieldRef<"ProjectActivity", 'String'>
    readonly projectId: FieldRef<"ProjectActivity", 'String'>
    readonly userId: FieldRef<"ProjectActivity", 'String'>
    readonly activityType: FieldRef<"ProjectActivity", 'ProjectActivityType'>
    readonly description: FieldRef<"ProjectActivity", 'String'>
    readonly metadata: FieldRef<"ProjectActivity", 'Json'>
    readonly createdAt: FieldRef<"ProjectActivity", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectActivity findUnique
   */
  export type ProjectActivityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityInclude<ExtArgs> | null
    /**
     * Filter, which ProjectActivity to fetch.
     */
    where: ProjectActivityWhereUniqueInput
  }

  /**
   * ProjectActivity findUniqueOrThrow
   */
  export type ProjectActivityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityInclude<ExtArgs> | null
    /**
     * Filter, which ProjectActivity to fetch.
     */
    where: ProjectActivityWhereUniqueInput
  }

  /**
   * ProjectActivity findFirst
   */
  export type ProjectActivityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityInclude<ExtArgs> | null
    /**
     * Filter, which ProjectActivity to fetch.
     */
    where?: ProjectActivityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectActivities to fetch.
     */
    orderBy?: ProjectActivityOrderByWithRelationInput | ProjectActivityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectActivities.
     */
    cursor?: ProjectActivityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectActivities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectActivities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectActivities.
     */
    distinct?: ProjectActivityScalarFieldEnum | ProjectActivityScalarFieldEnum[]
  }

  /**
   * ProjectActivity findFirstOrThrow
   */
  export type ProjectActivityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityInclude<ExtArgs> | null
    /**
     * Filter, which ProjectActivity to fetch.
     */
    where?: ProjectActivityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectActivities to fetch.
     */
    orderBy?: ProjectActivityOrderByWithRelationInput | ProjectActivityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectActivities.
     */
    cursor?: ProjectActivityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectActivities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectActivities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectActivities.
     */
    distinct?: ProjectActivityScalarFieldEnum | ProjectActivityScalarFieldEnum[]
  }

  /**
   * ProjectActivity findMany
   */
  export type ProjectActivityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityInclude<ExtArgs> | null
    /**
     * Filter, which ProjectActivities to fetch.
     */
    where?: ProjectActivityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectActivities to fetch.
     */
    orderBy?: ProjectActivityOrderByWithRelationInput | ProjectActivityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectActivities.
     */
    cursor?: ProjectActivityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectActivities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectActivities.
     */
    skip?: number
    distinct?: ProjectActivityScalarFieldEnum | ProjectActivityScalarFieldEnum[]
  }

  /**
   * ProjectActivity create
   */
  export type ProjectActivityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectActivity.
     */
    data: XOR<ProjectActivityCreateInput, ProjectActivityUncheckedCreateInput>
  }

  /**
   * ProjectActivity createMany
   */
  export type ProjectActivityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectActivities.
     */
    data: ProjectActivityCreateManyInput | ProjectActivityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectActivity createManyAndReturn
   */
  export type ProjectActivityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * The data used to create many ProjectActivities.
     */
    data: ProjectActivityCreateManyInput | ProjectActivityCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectActivity update
   */
  export type ProjectActivityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectActivity.
     */
    data: XOR<ProjectActivityUpdateInput, ProjectActivityUncheckedUpdateInput>
    /**
     * Choose, which ProjectActivity to update.
     */
    where: ProjectActivityWhereUniqueInput
  }

  /**
   * ProjectActivity updateMany
   */
  export type ProjectActivityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectActivities.
     */
    data: XOR<ProjectActivityUpdateManyMutationInput, ProjectActivityUncheckedUpdateManyInput>
    /**
     * Filter which ProjectActivities to update
     */
    where?: ProjectActivityWhereInput
    /**
     * Limit how many ProjectActivities to update.
     */
    limit?: number
  }

  /**
   * ProjectActivity updateManyAndReturn
   */
  export type ProjectActivityUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * The data used to update ProjectActivities.
     */
    data: XOR<ProjectActivityUpdateManyMutationInput, ProjectActivityUncheckedUpdateManyInput>
    /**
     * Filter which ProjectActivities to update
     */
    where?: ProjectActivityWhereInput
    /**
     * Limit how many ProjectActivities to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectActivity upsert
   */
  export type ProjectActivityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectActivity to update in case it exists.
     */
    where: ProjectActivityWhereUniqueInput
    /**
     * In case the ProjectActivity found by the `where` argument doesn't exist, create a new ProjectActivity with this data.
     */
    create: XOR<ProjectActivityCreateInput, ProjectActivityUncheckedCreateInput>
    /**
     * In case the ProjectActivity was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectActivityUpdateInput, ProjectActivityUncheckedUpdateInput>
  }

  /**
   * ProjectActivity delete
   */
  export type ProjectActivityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityInclude<ExtArgs> | null
    /**
     * Filter which ProjectActivity to delete.
     */
    where: ProjectActivityWhereUniqueInput
  }

  /**
   * ProjectActivity deleteMany
   */
  export type ProjectActivityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectActivities to delete
     */
    where?: ProjectActivityWhereInput
    /**
     * Limit how many ProjectActivities to delete.
     */
    limit?: number
  }

  /**
   * ProjectActivity without action
   */
  export type ProjectActivityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectActivity
     */
    select?: ProjectActivitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectActivity
     */
    omit?: ProjectActivityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectActivityInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ResearchProjectScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    title: 'title',
    slug: 'slug',
    description: 'description',
    researchDomain: 'researchDomain',
    researchSubDomain: 'researchSubDomain',
    methodology: 'methodology',
    hypothesis: 'hypothesis',
    status: 'status',
    priority: 'priority',
    startDate: 'startDate',
    targetCompletionDate: 'targetCompletionDate',
    completedAt: 'completedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    archivedAt: 'archivedAt',
    deletedAt: 'deletedAt'
  };

  export type ResearchProjectScalarFieldEnum = (typeof ResearchProjectScalarFieldEnum)[keyof typeof ResearchProjectScalarFieldEnum]


  export const ProjectObjectiveScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    title: 'title',
    description: 'description',
    status: 'status',
    position: 'position',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProjectObjectiveScalarFieldEnum = (typeof ProjectObjectiveScalarFieldEnum)[keyof typeof ProjectObjectiveScalarFieldEnum]


  export const ResearchQuestionScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    question: 'question',
    description: 'description',
    position: 'position',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ResearchQuestionScalarFieldEnum = (typeof ResearchQuestionScalarFieldEnum)[keyof typeof ResearchQuestionScalarFieldEnum]


  export const ProjectTagScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    name: 'name',
    normalizedName: 'normalizedName',
    createdAt: 'createdAt'
  };

  export type ProjectTagScalarFieldEnum = (typeof ProjectTagScalarFieldEnum)[keyof typeof ProjectTagScalarFieldEnum]


  export const ProjectActivityScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    userId: 'userId',
    activityType: 'activityType',
    description: 'description',
    metadata: 'metadata',
    createdAt: 'createdAt'
  };

  export type ProjectActivityScalarFieldEnum = (typeof ProjectActivityScalarFieldEnum)[keyof typeof ProjectActivityScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'ProjectStatus'
   */
  export type EnumProjectStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectStatus'>
    


  /**
   * Reference to a field of type 'ProjectStatus[]'
   */
  export type ListEnumProjectStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectStatus[]'>
    


  /**
   * Reference to a field of type 'ProjectPriority'
   */
  export type EnumProjectPriorityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectPriority'>
    


  /**
   * Reference to a field of type 'ProjectPriority[]'
   */
  export type ListEnumProjectPriorityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectPriority[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'ObjectiveStatus'
   */
  export type EnumObjectiveStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ObjectiveStatus'>
    


  /**
   * Reference to a field of type 'ObjectiveStatus[]'
   */
  export type ListEnumObjectiveStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ObjectiveStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'ResearchQuestionStatus'
   */
  export type EnumResearchQuestionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResearchQuestionStatus'>
    


  /**
   * Reference to a field of type 'ResearchQuestionStatus[]'
   */
  export type ListEnumResearchQuestionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResearchQuestionStatus[]'>
    


  /**
   * Reference to a field of type 'ProjectActivityType'
   */
  export type EnumProjectActivityTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectActivityType'>
    


  /**
   * Reference to a field of type 'ProjectActivityType[]'
   */
  export type ListEnumProjectActivityTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectActivityType[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ResearchProjectWhereInput = {
    AND?: ResearchProjectWhereInput | ResearchProjectWhereInput[]
    OR?: ResearchProjectWhereInput[]
    NOT?: ResearchProjectWhereInput | ResearchProjectWhereInput[]
    id?: UuidFilter<"ResearchProject"> | string
    userId?: UuidFilter<"ResearchProject"> | string
    title?: StringFilter<"ResearchProject"> | string
    slug?: StringNullableFilter<"ResearchProject"> | string | null
    description?: StringNullableFilter<"ResearchProject"> | string | null
    researchDomain?: StringFilter<"ResearchProject"> | string
    researchSubDomain?: StringNullableFilter<"ResearchProject"> | string | null
    methodology?: StringNullableFilter<"ResearchProject"> | string | null
    hypothesis?: StringNullableFilter<"ResearchProject"> | string | null
    status?: EnumProjectStatusFilter<"ResearchProject"> | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFilter<"ResearchProject"> | $Enums.ProjectPriority
    startDate?: DateTimeNullableFilter<"ResearchProject"> | Date | string | null
    targetCompletionDate?: DateTimeNullableFilter<"ResearchProject"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"ResearchProject"> | Date | string | null
    createdAt?: DateTimeFilter<"ResearchProject"> | Date | string
    updatedAt?: DateTimeFilter<"ResearchProject"> | Date | string
    archivedAt?: DateTimeNullableFilter<"ResearchProject"> | Date | string | null
    deletedAt?: DateTimeNullableFilter<"ResearchProject"> | Date | string | null
    objectives?: ProjectObjectiveListRelationFilter
    questions?: ResearchQuestionListRelationFilter
    tags?: ProjectTagListRelationFilter
    activities?: ProjectActivityListRelationFilter
  }

  export type ResearchProjectOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    slug?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    researchDomain?: SortOrder
    researchSubDomain?: SortOrderInput | SortOrder
    methodology?: SortOrderInput | SortOrder
    hypothesis?: SortOrderInput | SortOrder
    status?: SortOrder
    priority?: SortOrder
    startDate?: SortOrderInput | SortOrder
    targetCompletionDate?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    archivedAt?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    objectives?: ProjectObjectiveOrderByRelationAggregateInput
    questions?: ResearchQuestionOrderByRelationAggregateInput
    tags?: ProjectTagOrderByRelationAggregateInput
    activities?: ProjectActivityOrderByRelationAggregateInput
  }

  export type ResearchProjectWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_slug?: ResearchProjectUserIdSlugCompoundUniqueInput
    AND?: ResearchProjectWhereInput | ResearchProjectWhereInput[]
    OR?: ResearchProjectWhereInput[]
    NOT?: ResearchProjectWhereInput | ResearchProjectWhereInput[]
    userId?: UuidFilter<"ResearchProject"> | string
    title?: StringFilter<"ResearchProject"> | string
    slug?: StringNullableFilter<"ResearchProject"> | string | null
    description?: StringNullableFilter<"ResearchProject"> | string | null
    researchDomain?: StringFilter<"ResearchProject"> | string
    researchSubDomain?: StringNullableFilter<"ResearchProject"> | string | null
    methodology?: StringNullableFilter<"ResearchProject"> | string | null
    hypothesis?: StringNullableFilter<"ResearchProject"> | string | null
    status?: EnumProjectStatusFilter<"ResearchProject"> | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFilter<"ResearchProject"> | $Enums.ProjectPriority
    startDate?: DateTimeNullableFilter<"ResearchProject"> | Date | string | null
    targetCompletionDate?: DateTimeNullableFilter<"ResearchProject"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"ResearchProject"> | Date | string | null
    createdAt?: DateTimeFilter<"ResearchProject"> | Date | string
    updatedAt?: DateTimeFilter<"ResearchProject"> | Date | string
    archivedAt?: DateTimeNullableFilter<"ResearchProject"> | Date | string | null
    deletedAt?: DateTimeNullableFilter<"ResearchProject"> | Date | string | null
    objectives?: ProjectObjectiveListRelationFilter
    questions?: ResearchQuestionListRelationFilter
    tags?: ProjectTagListRelationFilter
    activities?: ProjectActivityListRelationFilter
  }, "id" | "userId_slug">

  export type ResearchProjectOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    slug?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    researchDomain?: SortOrder
    researchSubDomain?: SortOrderInput | SortOrder
    methodology?: SortOrderInput | SortOrder
    hypothesis?: SortOrderInput | SortOrder
    status?: SortOrder
    priority?: SortOrder
    startDate?: SortOrderInput | SortOrder
    targetCompletionDate?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    archivedAt?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    _count?: ResearchProjectCountOrderByAggregateInput
    _max?: ResearchProjectMaxOrderByAggregateInput
    _min?: ResearchProjectMinOrderByAggregateInput
  }

  export type ResearchProjectScalarWhereWithAggregatesInput = {
    AND?: ResearchProjectScalarWhereWithAggregatesInput | ResearchProjectScalarWhereWithAggregatesInput[]
    OR?: ResearchProjectScalarWhereWithAggregatesInput[]
    NOT?: ResearchProjectScalarWhereWithAggregatesInput | ResearchProjectScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ResearchProject"> | string
    userId?: UuidWithAggregatesFilter<"ResearchProject"> | string
    title?: StringWithAggregatesFilter<"ResearchProject"> | string
    slug?: StringNullableWithAggregatesFilter<"ResearchProject"> | string | null
    description?: StringNullableWithAggregatesFilter<"ResearchProject"> | string | null
    researchDomain?: StringWithAggregatesFilter<"ResearchProject"> | string
    researchSubDomain?: StringNullableWithAggregatesFilter<"ResearchProject"> | string | null
    methodology?: StringNullableWithAggregatesFilter<"ResearchProject"> | string | null
    hypothesis?: StringNullableWithAggregatesFilter<"ResearchProject"> | string | null
    status?: EnumProjectStatusWithAggregatesFilter<"ResearchProject"> | $Enums.ProjectStatus
    priority?: EnumProjectPriorityWithAggregatesFilter<"ResearchProject"> | $Enums.ProjectPriority
    startDate?: DateTimeNullableWithAggregatesFilter<"ResearchProject"> | Date | string | null
    targetCompletionDate?: DateTimeNullableWithAggregatesFilter<"ResearchProject"> | Date | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"ResearchProject"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ResearchProject"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ResearchProject"> | Date | string
    archivedAt?: DateTimeNullableWithAggregatesFilter<"ResearchProject"> | Date | string | null
    deletedAt?: DateTimeNullableWithAggregatesFilter<"ResearchProject"> | Date | string | null
  }

  export type ProjectObjectiveWhereInput = {
    AND?: ProjectObjectiveWhereInput | ProjectObjectiveWhereInput[]
    OR?: ProjectObjectiveWhereInput[]
    NOT?: ProjectObjectiveWhereInput | ProjectObjectiveWhereInput[]
    id?: UuidFilter<"ProjectObjective"> | string
    projectId?: UuidFilter<"ProjectObjective"> | string
    title?: StringFilter<"ProjectObjective"> | string
    description?: StringNullableFilter<"ProjectObjective"> | string | null
    status?: EnumObjectiveStatusFilter<"ProjectObjective"> | $Enums.ObjectiveStatus
    position?: IntFilter<"ProjectObjective"> | number
    createdAt?: DateTimeFilter<"ProjectObjective"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectObjective"> | Date | string
    project?: XOR<ResearchProjectScalarRelationFilter, ResearchProjectWhereInput>
  }

  export type ProjectObjectiveOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    project?: ResearchProjectOrderByWithRelationInput
  }

  export type ProjectObjectiveWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ProjectObjectiveWhereInput | ProjectObjectiveWhereInput[]
    OR?: ProjectObjectiveWhereInput[]
    NOT?: ProjectObjectiveWhereInput | ProjectObjectiveWhereInput[]
    projectId?: UuidFilter<"ProjectObjective"> | string
    title?: StringFilter<"ProjectObjective"> | string
    description?: StringNullableFilter<"ProjectObjective"> | string | null
    status?: EnumObjectiveStatusFilter<"ProjectObjective"> | $Enums.ObjectiveStatus
    position?: IntFilter<"ProjectObjective"> | number
    createdAt?: DateTimeFilter<"ProjectObjective"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectObjective"> | Date | string
    project?: XOR<ResearchProjectScalarRelationFilter, ResearchProjectWhereInput>
  }, "id">

  export type ProjectObjectiveOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProjectObjectiveCountOrderByAggregateInput
    _avg?: ProjectObjectiveAvgOrderByAggregateInput
    _max?: ProjectObjectiveMaxOrderByAggregateInput
    _min?: ProjectObjectiveMinOrderByAggregateInput
    _sum?: ProjectObjectiveSumOrderByAggregateInput
  }

  export type ProjectObjectiveScalarWhereWithAggregatesInput = {
    AND?: ProjectObjectiveScalarWhereWithAggregatesInput | ProjectObjectiveScalarWhereWithAggregatesInput[]
    OR?: ProjectObjectiveScalarWhereWithAggregatesInput[]
    NOT?: ProjectObjectiveScalarWhereWithAggregatesInput | ProjectObjectiveScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ProjectObjective"> | string
    projectId?: UuidWithAggregatesFilter<"ProjectObjective"> | string
    title?: StringWithAggregatesFilter<"ProjectObjective"> | string
    description?: StringNullableWithAggregatesFilter<"ProjectObjective"> | string | null
    status?: EnumObjectiveStatusWithAggregatesFilter<"ProjectObjective"> | $Enums.ObjectiveStatus
    position?: IntWithAggregatesFilter<"ProjectObjective"> | number
    createdAt?: DateTimeWithAggregatesFilter<"ProjectObjective"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ProjectObjective"> | Date | string
  }

  export type ResearchQuestionWhereInput = {
    AND?: ResearchQuestionWhereInput | ResearchQuestionWhereInput[]
    OR?: ResearchQuestionWhereInput[]
    NOT?: ResearchQuestionWhereInput | ResearchQuestionWhereInput[]
    id?: UuidFilter<"ResearchQuestion"> | string
    projectId?: UuidFilter<"ResearchQuestion"> | string
    question?: StringFilter<"ResearchQuestion"> | string
    description?: StringNullableFilter<"ResearchQuestion"> | string | null
    position?: IntFilter<"ResearchQuestion"> | number
    status?: EnumResearchQuestionStatusFilter<"ResearchQuestion"> | $Enums.ResearchQuestionStatus
    createdAt?: DateTimeFilter<"ResearchQuestion"> | Date | string
    updatedAt?: DateTimeFilter<"ResearchQuestion"> | Date | string
    project?: XOR<ResearchProjectScalarRelationFilter, ResearchProjectWhereInput>
  }

  export type ResearchQuestionOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    question?: SortOrder
    description?: SortOrderInput | SortOrder
    position?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    project?: ResearchProjectOrderByWithRelationInput
  }

  export type ResearchQuestionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ResearchQuestionWhereInput | ResearchQuestionWhereInput[]
    OR?: ResearchQuestionWhereInput[]
    NOT?: ResearchQuestionWhereInput | ResearchQuestionWhereInput[]
    projectId?: UuidFilter<"ResearchQuestion"> | string
    question?: StringFilter<"ResearchQuestion"> | string
    description?: StringNullableFilter<"ResearchQuestion"> | string | null
    position?: IntFilter<"ResearchQuestion"> | number
    status?: EnumResearchQuestionStatusFilter<"ResearchQuestion"> | $Enums.ResearchQuestionStatus
    createdAt?: DateTimeFilter<"ResearchQuestion"> | Date | string
    updatedAt?: DateTimeFilter<"ResearchQuestion"> | Date | string
    project?: XOR<ResearchProjectScalarRelationFilter, ResearchProjectWhereInput>
  }, "id">

  export type ResearchQuestionOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    question?: SortOrder
    description?: SortOrderInput | SortOrder
    position?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ResearchQuestionCountOrderByAggregateInput
    _avg?: ResearchQuestionAvgOrderByAggregateInput
    _max?: ResearchQuestionMaxOrderByAggregateInput
    _min?: ResearchQuestionMinOrderByAggregateInput
    _sum?: ResearchQuestionSumOrderByAggregateInput
  }

  export type ResearchQuestionScalarWhereWithAggregatesInput = {
    AND?: ResearchQuestionScalarWhereWithAggregatesInput | ResearchQuestionScalarWhereWithAggregatesInput[]
    OR?: ResearchQuestionScalarWhereWithAggregatesInput[]
    NOT?: ResearchQuestionScalarWhereWithAggregatesInput | ResearchQuestionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ResearchQuestion"> | string
    projectId?: UuidWithAggregatesFilter<"ResearchQuestion"> | string
    question?: StringWithAggregatesFilter<"ResearchQuestion"> | string
    description?: StringNullableWithAggregatesFilter<"ResearchQuestion"> | string | null
    position?: IntWithAggregatesFilter<"ResearchQuestion"> | number
    status?: EnumResearchQuestionStatusWithAggregatesFilter<"ResearchQuestion"> | $Enums.ResearchQuestionStatus
    createdAt?: DateTimeWithAggregatesFilter<"ResearchQuestion"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ResearchQuestion"> | Date | string
  }

  export type ProjectTagWhereInput = {
    AND?: ProjectTagWhereInput | ProjectTagWhereInput[]
    OR?: ProjectTagWhereInput[]
    NOT?: ProjectTagWhereInput | ProjectTagWhereInput[]
    id?: UuidFilter<"ProjectTag"> | string
    projectId?: UuidFilter<"ProjectTag"> | string
    name?: StringFilter<"ProjectTag"> | string
    normalizedName?: StringFilter<"ProjectTag"> | string
    createdAt?: DateTimeFilter<"ProjectTag"> | Date | string
    project?: XOR<ResearchProjectScalarRelationFilter, ResearchProjectWhereInput>
  }

  export type ProjectTagOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    name?: SortOrder
    normalizedName?: SortOrder
    createdAt?: SortOrder
    project?: ResearchProjectOrderByWithRelationInput
  }

  export type ProjectTagWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    projectId_normalizedName?: ProjectTagProjectIdNormalizedNameCompoundUniqueInput
    AND?: ProjectTagWhereInput | ProjectTagWhereInput[]
    OR?: ProjectTagWhereInput[]
    NOT?: ProjectTagWhereInput | ProjectTagWhereInput[]
    projectId?: UuidFilter<"ProjectTag"> | string
    name?: StringFilter<"ProjectTag"> | string
    normalizedName?: StringFilter<"ProjectTag"> | string
    createdAt?: DateTimeFilter<"ProjectTag"> | Date | string
    project?: XOR<ResearchProjectScalarRelationFilter, ResearchProjectWhereInput>
  }, "id" | "projectId_normalizedName">

  export type ProjectTagOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    name?: SortOrder
    normalizedName?: SortOrder
    createdAt?: SortOrder
    _count?: ProjectTagCountOrderByAggregateInput
    _max?: ProjectTagMaxOrderByAggregateInput
    _min?: ProjectTagMinOrderByAggregateInput
  }

  export type ProjectTagScalarWhereWithAggregatesInput = {
    AND?: ProjectTagScalarWhereWithAggregatesInput | ProjectTagScalarWhereWithAggregatesInput[]
    OR?: ProjectTagScalarWhereWithAggregatesInput[]
    NOT?: ProjectTagScalarWhereWithAggregatesInput | ProjectTagScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ProjectTag"> | string
    projectId?: UuidWithAggregatesFilter<"ProjectTag"> | string
    name?: StringWithAggregatesFilter<"ProjectTag"> | string
    normalizedName?: StringWithAggregatesFilter<"ProjectTag"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ProjectTag"> | Date | string
  }

  export type ProjectActivityWhereInput = {
    AND?: ProjectActivityWhereInput | ProjectActivityWhereInput[]
    OR?: ProjectActivityWhereInput[]
    NOT?: ProjectActivityWhereInput | ProjectActivityWhereInput[]
    id?: UuidFilter<"ProjectActivity"> | string
    projectId?: UuidFilter<"ProjectActivity"> | string
    userId?: UuidFilter<"ProjectActivity"> | string
    activityType?: EnumProjectActivityTypeFilter<"ProjectActivity"> | $Enums.ProjectActivityType
    description?: StringFilter<"ProjectActivity"> | string
    metadata?: JsonNullableFilter<"ProjectActivity">
    createdAt?: DateTimeFilter<"ProjectActivity"> | Date | string
    project?: XOR<ResearchProjectScalarRelationFilter, ResearchProjectWhereInput>
  }

  export type ProjectActivityOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    userId?: SortOrder
    activityType?: SortOrder
    description?: SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    project?: ResearchProjectOrderByWithRelationInput
  }

  export type ProjectActivityWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ProjectActivityWhereInput | ProjectActivityWhereInput[]
    OR?: ProjectActivityWhereInput[]
    NOT?: ProjectActivityWhereInput | ProjectActivityWhereInput[]
    projectId?: UuidFilter<"ProjectActivity"> | string
    userId?: UuidFilter<"ProjectActivity"> | string
    activityType?: EnumProjectActivityTypeFilter<"ProjectActivity"> | $Enums.ProjectActivityType
    description?: StringFilter<"ProjectActivity"> | string
    metadata?: JsonNullableFilter<"ProjectActivity">
    createdAt?: DateTimeFilter<"ProjectActivity"> | Date | string
    project?: XOR<ResearchProjectScalarRelationFilter, ResearchProjectWhereInput>
  }, "id">

  export type ProjectActivityOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    userId?: SortOrder
    activityType?: SortOrder
    description?: SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ProjectActivityCountOrderByAggregateInput
    _max?: ProjectActivityMaxOrderByAggregateInput
    _min?: ProjectActivityMinOrderByAggregateInput
  }

  export type ProjectActivityScalarWhereWithAggregatesInput = {
    AND?: ProjectActivityScalarWhereWithAggregatesInput | ProjectActivityScalarWhereWithAggregatesInput[]
    OR?: ProjectActivityScalarWhereWithAggregatesInput[]
    NOT?: ProjectActivityScalarWhereWithAggregatesInput | ProjectActivityScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ProjectActivity"> | string
    projectId?: UuidWithAggregatesFilter<"ProjectActivity"> | string
    userId?: UuidWithAggregatesFilter<"ProjectActivity"> | string
    activityType?: EnumProjectActivityTypeWithAggregatesFilter<"ProjectActivity"> | $Enums.ProjectActivityType
    description?: StringWithAggregatesFilter<"ProjectActivity"> | string
    metadata?: JsonNullableWithAggregatesFilter<"ProjectActivity">
    createdAt?: DateTimeWithAggregatesFilter<"ProjectActivity"> | Date | string
  }

  export type ResearchProjectCreateInput = {
    id?: string
    userId: string
    title: string
    slug?: string | null
    description?: string | null
    researchDomain: string
    researchSubDomain?: string | null
    methodology?: string | null
    hypothesis?: string | null
    status?: $Enums.ProjectStatus
    priority?: $Enums.ProjectPriority
    startDate?: Date | string | null
    targetCompletionDate?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    deletedAt?: Date | string | null
    objectives?: ProjectObjectiveCreateNestedManyWithoutProjectInput
    questions?: ResearchQuestionCreateNestedManyWithoutProjectInput
    tags?: ProjectTagCreateNestedManyWithoutProjectInput
    activities?: ProjectActivityCreateNestedManyWithoutProjectInput
  }

  export type ResearchProjectUncheckedCreateInput = {
    id?: string
    userId: string
    title: string
    slug?: string | null
    description?: string | null
    researchDomain: string
    researchSubDomain?: string | null
    methodology?: string | null
    hypothesis?: string | null
    status?: $Enums.ProjectStatus
    priority?: $Enums.ProjectPriority
    startDate?: Date | string | null
    targetCompletionDate?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    deletedAt?: Date | string | null
    objectives?: ProjectObjectiveUncheckedCreateNestedManyWithoutProjectInput
    questions?: ResearchQuestionUncheckedCreateNestedManyWithoutProjectInput
    tags?: ProjectTagUncheckedCreateNestedManyWithoutProjectInput
    activities?: ProjectActivityUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ResearchProjectUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    objectives?: ProjectObjectiveUpdateManyWithoutProjectNestedInput
    questions?: ResearchQuestionUpdateManyWithoutProjectNestedInput
    tags?: ProjectTagUpdateManyWithoutProjectNestedInput
    activities?: ProjectActivityUpdateManyWithoutProjectNestedInput
  }

  export type ResearchProjectUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    objectives?: ProjectObjectiveUncheckedUpdateManyWithoutProjectNestedInput
    questions?: ResearchQuestionUncheckedUpdateManyWithoutProjectNestedInput
    tags?: ProjectTagUncheckedUpdateManyWithoutProjectNestedInput
    activities?: ProjectActivityUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ResearchProjectCreateManyInput = {
    id?: string
    userId: string
    title: string
    slug?: string | null
    description?: string | null
    researchDomain: string
    researchSubDomain?: string | null
    methodology?: string | null
    hypothesis?: string | null
    status?: $Enums.ProjectStatus
    priority?: $Enums.ProjectPriority
    startDate?: Date | string | null
    targetCompletionDate?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    deletedAt?: Date | string | null
  }

  export type ResearchProjectUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ResearchProjectUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ProjectObjectiveCreateInput = {
    id?: string
    title: string
    description?: string | null
    status?: $Enums.ObjectiveStatus
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    project: ResearchProjectCreateNestedOneWithoutObjectivesInput
  }

  export type ProjectObjectiveUncheckedCreateInput = {
    id?: string
    projectId: string
    title: string
    description?: string | null
    status?: $Enums.ObjectiveStatus
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProjectObjectiveUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumObjectiveStatusFieldUpdateOperationsInput | $Enums.ObjectiveStatus
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ResearchProjectUpdateOneRequiredWithoutObjectivesNestedInput
  }

  export type ProjectObjectiveUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumObjectiveStatusFieldUpdateOperationsInput | $Enums.ObjectiveStatus
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectObjectiveCreateManyInput = {
    id?: string
    projectId: string
    title: string
    description?: string | null
    status?: $Enums.ObjectiveStatus
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProjectObjectiveUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumObjectiveStatusFieldUpdateOperationsInput | $Enums.ObjectiveStatus
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectObjectiveUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumObjectiveStatusFieldUpdateOperationsInput | $Enums.ObjectiveStatus
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResearchQuestionCreateInput = {
    id?: string
    question: string
    description?: string | null
    position?: number
    status?: $Enums.ResearchQuestionStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    project: ResearchProjectCreateNestedOneWithoutQuestionsInput
  }

  export type ResearchQuestionUncheckedCreateInput = {
    id?: string
    projectId: string
    question: string
    description?: string | null
    position?: number
    status?: $Enums.ResearchQuestionStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResearchQuestionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    question?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    position?: IntFieldUpdateOperationsInput | number
    status?: EnumResearchQuestionStatusFieldUpdateOperationsInput | $Enums.ResearchQuestionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ResearchProjectUpdateOneRequiredWithoutQuestionsNestedInput
  }

  export type ResearchQuestionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    question?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    position?: IntFieldUpdateOperationsInput | number
    status?: EnumResearchQuestionStatusFieldUpdateOperationsInput | $Enums.ResearchQuestionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResearchQuestionCreateManyInput = {
    id?: string
    projectId: string
    question: string
    description?: string | null
    position?: number
    status?: $Enums.ResearchQuestionStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResearchQuestionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    question?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    position?: IntFieldUpdateOperationsInput | number
    status?: EnumResearchQuestionStatusFieldUpdateOperationsInput | $Enums.ResearchQuestionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResearchQuestionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    question?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    position?: IntFieldUpdateOperationsInput | number
    status?: EnumResearchQuestionStatusFieldUpdateOperationsInput | $Enums.ResearchQuestionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectTagCreateInput = {
    id?: string
    name: string
    normalizedName: string
    createdAt?: Date | string
    project: ResearchProjectCreateNestedOneWithoutTagsInput
  }

  export type ProjectTagUncheckedCreateInput = {
    id?: string
    projectId: string
    name: string
    normalizedName: string
    createdAt?: Date | string
  }

  export type ProjectTagUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ResearchProjectUpdateOneRequiredWithoutTagsNestedInput
  }

  export type ProjectTagUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectTagCreateManyInput = {
    id?: string
    projectId: string
    name: string
    normalizedName: string
    createdAt?: Date | string
  }

  export type ProjectTagUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectTagUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectActivityCreateInput = {
    id?: string
    userId: string
    activityType: $Enums.ProjectActivityType
    description: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    project: ResearchProjectCreateNestedOneWithoutActivitiesInput
  }

  export type ProjectActivityUncheckedCreateInput = {
    id?: string
    projectId: string
    userId: string
    activityType: $Enums.ProjectActivityType
    description: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ProjectActivityUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    activityType?: EnumProjectActivityTypeFieldUpdateOperationsInput | $Enums.ProjectActivityType
    description?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ResearchProjectUpdateOneRequiredWithoutActivitiesNestedInput
  }

  export type ProjectActivityUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    activityType?: EnumProjectActivityTypeFieldUpdateOperationsInput | $Enums.ProjectActivityType
    description?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectActivityCreateManyInput = {
    id?: string
    projectId: string
    userId: string
    activityType: $Enums.ProjectActivityType
    description: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ProjectActivityUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    activityType?: EnumProjectActivityTypeFieldUpdateOperationsInput | $Enums.ProjectActivityType
    description?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectActivityUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    activityType?: EnumProjectActivityTypeFieldUpdateOperationsInput | $Enums.ProjectActivityType
    description?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumProjectStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectStatus | EnumProjectStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectStatus[] | ListEnumProjectStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectStatus[] | ListEnumProjectStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectStatusFilter<$PrismaModel> | $Enums.ProjectStatus
  }

  export type EnumProjectPriorityFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectPriority | EnumProjectPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectPriority[] | ListEnumProjectPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectPriority[] | ListEnumProjectPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectPriorityFilter<$PrismaModel> | $Enums.ProjectPriority
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ProjectObjectiveListRelationFilter = {
    every?: ProjectObjectiveWhereInput
    some?: ProjectObjectiveWhereInput
    none?: ProjectObjectiveWhereInput
  }

  export type ResearchQuestionListRelationFilter = {
    every?: ResearchQuestionWhereInput
    some?: ResearchQuestionWhereInput
    none?: ResearchQuestionWhereInput
  }

  export type ProjectTagListRelationFilter = {
    every?: ProjectTagWhereInput
    some?: ProjectTagWhereInput
    none?: ProjectTagWhereInput
  }

  export type ProjectActivityListRelationFilter = {
    every?: ProjectActivityWhereInput
    some?: ProjectActivityWhereInput
    none?: ProjectActivityWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ProjectObjectiveOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ResearchQuestionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjectTagOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjectActivityOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ResearchProjectUserIdSlugCompoundUniqueInput = {
    userId: string
    slug: string
  }

  export type ResearchProjectCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    researchDomain?: SortOrder
    researchSubDomain?: SortOrder
    methodology?: SortOrder
    hypothesis?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    startDate?: SortOrder
    targetCompletionDate?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    archivedAt?: SortOrder
    deletedAt?: SortOrder
  }

  export type ResearchProjectMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    researchDomain?: SortOrder
    researchSubDomain?: SortOrder
    methodology?: SortOrder
    hypothesis?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    startDate?: SortOrder
    targetCompletionDate?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    archivedAt?: SortOrder
    deletedAt?: SortOrder
  }

  export type ResearchProjectMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    researchDomain?: SortOrder
    researchSubDomain?: SortOrder
    methodology?: SortOrder
    hypothesis?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    startDate?: SortOrder
    targetCompletionDate?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    archivedAt?: SortOrder
    deletedAt?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumProjectStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectStatus | EnumProjectStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectStatus[] | ListEnumProjectStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectStatus[] | ListEnumProjectStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProjectStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProjectStatusFilter<$PrismaModel>
    _max?: NestedEnumProjectStatusFilter<$PrismaModel>
  }

  export type EnumProjectPriorityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectPriority | EnumProjectPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectPriority[] | ListEnumProjectPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectPriority[] | ListEnumProjectPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectPriorityWithAggregatesFilter<$PrismaModel> | $Enums.ProjectPriority
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProjectPriorityFilter<$PrismaModel>
    _max?: NestedEnumProjectPriorityFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumObjectiveStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ObjectiveStatus | EnumObjectiveStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ObjectiveStatus[] | ListEnumObjectiveStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObjectiveStatus[] | ListEnumObjectiveStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumObjectiveStatusFilter<$PrismaModel> | $Enums.ObjectiveStatus
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type ResearchProjectScalarRelationFilter = {
    is?: ResearchProjectWhereInput
    isNot?: ResearchProjectWhereInput
  }

  export type ProjectObjectiveCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectObjectiveAvgOrderByAggregateInput = {
    position?: SortOrder
  }

  export type ProjectObjectiveMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectObjectiveMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectObjectiveSumOrderByAggregateInput = {
    position?: SortOrder
  }

  export type EnumObjectiveStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ObjectiveStatus | EnumObjectiveStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ObjectiveStatus[] | ListEnumObjectiveStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObjectiveStatus[] | ListEnumObjectiveStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumObjectiveStatusWithAggregatesFilter<$PrismaModel> | $Enums.ObjectiveStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumObjectiveStatusFilter<$PrismaModel>
    _max?: NestedEnumObjectiveStatusFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumResearchQuestionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ResearchQuestionStatus | EnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResearchQuestionStatus[] | ListEnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResearchQuestionStatus[] | ListEnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResearchQuestionStatusFilter<$PrismaModel> | $Enums.ResearchQuestionStatus
  }

  export type ResearchQuestionCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    question?: SortOrder
    description?: SortOrder
    position?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResearchQuestionAvgOrderByAggregateInput = {
    position?: SortOrder
  }

  export type ResearchQuestionMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    question?: SortOrder
    description?: SortOrder
    position?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResearchQuestionMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    question?: SortOrder
    description?: SortOrder
    position?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ResearchQuestionSumOrderByAggregateInput = {
    position?: SortOrder
  }

  export type EnumResearchQuestionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ResearchQuestionStatus | EnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResearchQuestionStatus[] | ListEnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResearchQuestionStatus[] | ListEnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResearchQuestionStatusWithAggregatesFilter<$PrismaModel> | $Enums.ResearchQuestionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumResearchQuestionStatusFilter<$PrismaModel>
    _max?: NestedEnumResearchQuestionStatusFilter<$PrismaModel>
  }

  export type ProjectTagProjectIdNormalizedNameCompoundUniqueInput = {
    projectId: string
    normalizedName: string
  }

  export type ProjectTagCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    name?: SortOrder
    normalizedName?: SortOrder
    createdAt?: SortOrder
  }

  export type ProjectTagMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    name?: SortOrder
    normalizedName?: SortOrder
    createdAt?: SortOrder
  }

  export type ProjectTagMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    name?: SortOrder
    normalizedName?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumProjectActivityTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectActivityType | EnumProjectActivityTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectActivityType[] | ListEnumProjectActivityTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectActivityType[] | ListEnumProjectActivityTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectActivityTypeFilter<$PrismaModel> | $Enums.ProjectActivityType
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type ProjectActivityCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    userId?: SortOrder
    activityType?: SortOrder
    description?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
  }

  export type ProjectActivityMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    userId?: SortOrder
    activityType?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type ProjectActivityMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    userId?: SortOrder
    activityType?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumProjectActivityTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectActivityType | EnumProjectActivityTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectActivityType[] | ListEnumProjectActivityTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectActivityType[] | ListEnumProjectActivityTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectActivityTypeWithAggregatesFilter<$PrismaModel> | $Enums.ProjectActivityType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProjectActivityTypeFilter<$PrismaModel>
    _max?: NestedEnumProjectActivityTypeFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type ProjectObjectiveCreateNestedManyWithoutProjectInput = {
    create?: XOR<ProjectObjectiveCreateWithoutProjectInput, ProjectObjectiveUncheckedCreateWithoutProjectInput> | ProjectObjectiveCreateWithoutProjectInput[] | ProjectObjectiveUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectObjectiveCreateOrConnectWithoutProjectInput | ProjectObjectiveCreateOrConnectWithoutProjectInput[]
    createMany?: ProjectObjectiveCreateManyProjectInputEnvelope
    connect?: ProjectObjectiveWhereUniqueInput | ProjectObjectiveWhereUniqueInput[]
  }

  export type ResearchQuestionCreateNestedManyWithoutProjectInput = {
    create?: XOR<ResearchQuestionCreateWithoutProjectInput, ResearchQuestionUncheckedCreateWithoutProjectInput> | ResearchQuestionCreateWithoutProjectInput[] | ResearchQuestionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ResearchQuestionCreateOrConnectWithoutProjectInput | ResearchQuestionCreateOrConnectWithoutProjectInput[]
    createMany?: ResearchQuestionCreateManyProjectInputEnvelope
    connect?: ResearchQuestionWhereUniqueInput | ResearchQuestionWhereUniqueInput[]
  }

  export type ProjectTagCreateNestedManyWithoutProjectInput = {
    create?: XOR<ProjectTagCreateWithoutProjectInput, ProjectTagUncheckedCreateWithoutProjectInput> | ProjectTagCreateWithoutProjectInput[] | ProjectTagUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectTagCreateOrConnectWithoutProjectInput | ProjectTagCreateOrConnectWithoutProjectInput[]
    createMany?: ProjectTagCreateManyProjectInputEnvelope
    connect?: ProjectTagWhereUniqueInput | ProjectTagWhereUniqueInput[]
  }

  export type ProjectActivityCreateNestedManyWithoutProjectInput = {
    create?: XOR<ProjectActivityCreateWithoutProjectInput, ProjectActivityUncheckedCreateWithoutProjectInput> | ProjectActivityCreateWithoutProjectInput[] | ProjectActivityUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectActivityCreateOrConnectWithoutProjectInput | ProjectActivityCreateOrConnectWithoutProjectInput[]
    createMany?: ProjectActivityCreateManyProjectInputEnvelope
    connect?: ProjectActivityWhereUniqueInput | ProjectActivityWhereUniqueInput[]
  }

  export type ProjectObjectiveUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<ProjectObjectiveCreateWithoutProjectInput, ProjectObjectiveUncheckedCreateWithoutProjectInput> | ProjectObjectiveCreateWithoutProjectInput[] | ProjectObjectiveUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectObjectiveCreateOrConnectWithoutProjectInput | ProjectObjectiveCreateOrConnectWithoutProjectInput[]
    createMany?: ProjectObjectiveCreateManyProjectInputEnvelope
    connect?: ProjectObjectiveWhereUniqueInput | ProjectObjectiveWhereUniqueInput[]
  }

  export type ResearchQuestionUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<ResearchQuestionCreateWithoutProjectInput, ResearchQuestionUncheckedCreateWithoutProjectInput> | ResearchQuestionCreateWithoutProjectInput[] | ResearchQuestionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ResearchQuestionCreateOrConnectWithoutProjectInput | ResearchQuestionCreateOrConnectWithoutProjectInput[]
    createMany?: ResearchQuestionCreateManyProjectInputEnvelope
    connect?: ResearchQuestionWhereUniqueInput | ResearchQuestionWhereUniqueInput[]
  }

  export type ProjectTagUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<ProjectTagCreateWithoutProjectInput, ProjectTagUncheckedCreateWithoutProjectInput> | ProjectTagCreateWithoutProjectInput[] | ProjectTagUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectTagCreateOrConnectWithoutProjectInput | ProjectTagCreateOrConnectWithoutProjectInput[]
    createMany?: ProjectTagCreateManyProjectInputEnvelope
    connect?: ProjectTagWhereUniqueInput | ProjectTagWhereUniqueInput[]
  }

  export type ProjectActivityUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<ProjectActivityCreateWithoutProjectInput, ProjectActivityUncheckedCreateWithoutProjectInput> | ProjectActivityCreateWithoutProjectInput[] | ProjectActivityUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectActivityCreateOrConnectWithoutProjectInput | ProjectActivityCreateOrConnectWithoutProjectInput[]
    createMany?: ProjectActivityCreateManyProjectInputEnvelope
    connect?: ProjectActivityWhereUniqueInput | ProjectActivityWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumProjectStatusFieldUpdateOperationsInput = {
    set?: $Enums.ProjectStatus
  }

  export type EnumProjectPriorityFieldUpdateOperationsInput = {
    set?: $Enums.ProjectPriority
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ProjectObjectiveUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ProjectObjectiveCreateWithoutProjectInput, ProjectObjectiveUncheckedCreateWithoutProjectInput> | ProjectObjectiveCreateWithoutProjectInput[] | ProjectObjectiveUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectObjectiveCreateOrConnectWithoutProjectInput | ProjectObjectiveCreateOrConnectWithoutProjectInput[]
    upsert?: ProjectObjectiveUpsertWithWhereUniqueWithoutProjectInput | ProjectObjectiveUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ProjectObjectiveCreateManyProjectInputEnvelope
    set?: ProjectObjectiveWhereUniqueInput | ProjectObjectiveWhereUniqueInput[]
    disconnect?: ProjectObjectiveWhereUniqueInput | ProjectObjectiveWhereUniqueInput[]
    delete?: ProjectObjectiveWhereUniqueInput | ProjectObjectiveWhereUniqueInput[]
    connect?: ProjectObjectiveWhereUniqueInput | ProjectObjectiveWhereUniqueInput[]
    update?: ProjectObjectiveUpdateWithWhereUniqueWithoutProjectInput | ProjectObjectiveUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ProjectObjectiveUpdateManyWithWhereWithoutProjectInput | ProjectObjectiveUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ProjectObjectiveScalarWhereInput | ProjectObjectiveScalarWhereInput[]
  }

  export type ResearchQuestionUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ResearchQuestionCreateWithoutProjectInput, ResearchQuestionUncheckedCreateWithoutProjectInput> | ResearchQuestionCreateWithoutProjectInput[] | ResearchQuestionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ResearchQuestionCreateOrConnectWithoutProjectInput | ResearchQuestionCreateOrConnectWithoutProjectInput[]
    upsert?: ResearchQuestionUpsertWithWhereUniqueWithoutProjectInput | ResearchQuestionUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ResearchQuestionCreateManyProjectInputEnvelope
    set?: ResearchQuestionWhereUniqueInput | ResearchQuestionWhereUniqueInput[]
    disconnect?: ResearchQuestionWhereUniqueInput | ResearchQuestionWhereUniqueInput[]
    delete?: ResearchQuestionWhereUniqueInput | ResearchQuestionWhereUniqueInput[]
    connect?: ResearchQuestionWhereUniqueInput | ResearchQuestionWhereUniqueInput[]
    update?: ResearchQuestionUpdateWithWhereUniqueWithoutProjectInput | ResearchQuestionUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ResearchQuestionUpdateManyWithWhereWithoutProjectInput | ResearchQuestionUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ResearchQuestionScalarWhereInput | ResearchQuestionScalarWhereInput[]
  }

  export type ProjectTagUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ProjectTagCreateWithoutProjectInput, ProjectTagUncheckedCreateWithoutProjectInput> | ProjectTagCreateWithoutProjectInput[] | ProjectTagUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectTagCreateOrConnectWithoutProjectInput | ProjectTagCreateOrConnectWithoutProjectInput[]
    upsert?: ProjectTagUpsertWithWhereUniqueWithoutProjectInput | ProjectTagUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ProjectTagCreateManyProjectInputEnvelope
    set?: ProjectTagWhereUniqueInput | ProjectTagWhereUniqueInput[]
    disconnect?: ProjectTagWhereUniqueInput | ProjectTagWhereUniqueInput[]
    delete?: ProjectTagWhereUniqueInput | ProjectTagWhereUniqueInput[]
    connect?: ProjectTagWhereUniqueInput | ProjectTagWhereUniqueInput[]
    update?: ProjectTagUpdateWithWhereUniqueWithoutProjectInput | ProjectTagUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ProjectTagUpdateManyWithWhereWithoutProjectInput | ProjectTagUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ProjectTagScalarWhereInput | ProjectTagScalarWhereInput[]
  }

  export type ProjectActivityUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ProjectActivityCreateWithoutProjectInput, ProjectActivityUncheckedCreateWithoutProjectInput> | ProjectActivityCreateWithoutProjectInput[] | ProjectActivityUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectActivityCreateOrConnectWithoutProjectInput | ProjectActivityCreateOrConnectWithoutProjectInput[]
    upsert?: ProjectActivityUpsertWithWhereUniqueWithoutProjectInput | ProjectActivityUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ProjectActivityCreateManyProjectInputEnvelope
    set?: ProjectActivityWhereUniqueInput | ProjectActivityWhereUniqueInput[]
    disconnect?: ProjectActivityWhereUniqueInput | ProjectActivityWhereUniqueInput[]
    delete?: ProjectActivityWhereUniqueInput | ProjectActivityWhereUniqueInput[]
    connect?: ProjectActivityWhereUniqueInput | ProjectActivityWhereUniqueInput[]
    update?: ProjectActivityUpdateWithWhereUniqueWithoutProjectInput | ProjectActivityUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ProjectActivityUpdateManyWithWhereWithoutProjectInput | ProjectActivityUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ProjectActivityScalarWhereInput | ProjectActivityScalarWhereInput[]
  }

  export type ProjectObjectiveUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ProjectObjectiveCreateWithoutProjectInput, ProjectObjectiveUncheckedCreateWithoutProjectInput> | ProjectObjectiveCreateWithoutProjectInput[] | ProjectObjectiveUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectObjectiveCreateOrConnectWithoutProjectInput | ProjectObjectiveCreateOrConnectWithoutProjectInput[]
    upsert?: ProjectObjectiveUpsertWithWhereUniqueWithoutProjectInput | ProjectObjectiveUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ProjectObjectiveCreateManyProjectInputEnvelope
    set?: ProjectObjectiveWhereUniqueInput | ProjectObjectiveWhereUniqueInput[]
    disconnect?: ProjectObjectiveWhereUniqueInput | ProjectObjectiveWhereUniqueInput[]
    delete?: ProjectObjectiveWhereUniqueInput | ProjectObjectiveWhereUniqueInput[]
    connect?: ProjectObjectiveWhereUniqueInput | ProjectObjectiveWhereUniqueInput[]
    update?: ProjectObjectiveUpdateWithWhereUniqueWithoutProjectInput | ProjectObjectiveUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ProjectObjectiveUpdateManyWithWhereWithoutProjectInput | ProjectObjectiveUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ProjectObjectiveScalarWhereInput | ProjectObjectiveScalarWhereInput[]
  }

  export type ResearchQuestionUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ResearchQuestionCreateWithoutProjectInput, ResearchQuestionUncheckedCreateWithoutProjectInput> | ResearchQuestionCreateWithoutProjectInput[] | ResearchQuestionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ResearchQuestionCreateOrConnectWithoutProjectInput | ResearchQuestionCreateOrConnectWithoutProjectInput[]
    upsert?: ResearchQuestionUpsertWithWhereUniqueWithoutProjectInput | ResearchQuestionUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ResearchQuestionCreateManyProjectInputEnvelope
    set?: ResearchQuestionWhereUniqueInput | ResearchQuestionWhereUniqueInput[]
    disconnect?: ResearchQuestionWhereUniqueInput | ResearchQuestionWhereUniqueInput[]
    delete?: ResearchQuestionWhereUniqueInput | ResearchQuestionWhereUniqueInput[]
    connect?: ResearchQuestionWhereUniqueInput | ResearchQuestionWhereUniqueInput[]
    update?: ResearchQuestionUpdateWithWhereUniqueWithoutProjectInput | ResearchQuestionUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ResearchQuestionUpdateManyWithWhereWithoutProjectInput | ResearchQuestionUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ResearchQuestionScalarWhereInput | ResearchQuestionScalarWhereInput[]
  }

  export type ProjectTagUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ProjectTagCreateWithoutProjectInput, ProjectTagUncheckedCreateWithoutProjectInput> | ProjectTagCreateWithoutProjectInput[] | ProjectTagUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectTagCreateOrConnectWithoutProjectInput | ProjectTagCreateOrConnectWithoutProjectInput[]
    upsert?: ProjectTagUpsertWithWhereUniqueWithoutProjectInput | ProjectTagUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ProjectTagCreateManyProjectInputEnvelope
    set?: ProjectTagWhereUniqueInput | ProjectTagWhereUniqueInput[]
    disconnect?: ProjectTagWhereUniqueInput | ProjectTagWhereUniqueInput[]
    delete?: ProjectTagWhereUniqueInput | ProjectTagWhereUniqueInput[]
    connect?: ProjectTagWhereUniqueInput | ProjectTagWhereUniqueInput[]
    update?: ProjectTagUpdateWithWhereUniqueWithoutProjectInput | ProjectTagUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ProjectTagUpdateManyWithWhereWithoutProjectInput | ProjectTagUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ProjectTagScalarWhereInput | ProjectTagScalarWhereInput[]
  }

  export type ProjectActivityUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ProjectActivityCreateWithoutProjectInput, ProjectActivityUncheckedCreateWithoutProjectInput> | ProjectActivityCreateWithoutProjectInput[] | ProjectActivityUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectActivityCreateOrConnectWithoutProjectInput | ProjectActivityCreateOrConnectWithoutProjectInput[]
    upsert?: ProjectActivityUpsertWithWhereUniqueWithoutProjectInput | ProjectActivityUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ProjectActivityCreateManyProjectInputEnvelope
    set?: ProjectActivityWhereUniqueInput | ProjectActivityWhereUniqueInput[]
    disconnect?: ProjectActivityWhereUniqueInput | ProjectActivityWhereUniqueInput[]
    delete?: ProjectActivityWhereUniqueInput | ProjectActivityWhereUniqueInput[]
    connect?: ProjectActivityWhereUniqueInput | ProjectActivityWhereUniqueInput[]
    update?: ProjectActivityUpdateWithWhereUniqueWithoutProjectInput | ProjectActivityUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ProjectActivityUpdateManyWithWhereWithoutProjectInput | ProjectActivityUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ProjectActivityScalarWhereInput | ProjectActivityScalarWhereInput[]
  }

  export type ResearchProjectCreateNestedOneWithoutObjectivesInput = {
    create?: XOR<ResearchProjectCreateWithoutObjectivesInput, ResearchProjectUncheckedCreateWithoutObjectivesInput>
    connectOrCreate?: ResearchProjectCreateOrConnectWithoutObjectivesInput
    connect?: ResearchProjectWhereUniqueInput
  }

  export type EnumObjectiveStatusFieldUpdateOperationsInput = {
    set?: $Enums.ObjectiveStatus
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ResearchProjectUpdateOneRequiredWithoutObjectivesNestedInput = {
    create?: XOR<ResearchProjectCreateWithoutObjectivesInput, ResearchProjectUncheckedCreateWithoutObjectivesInput>
    connectOrCreate?: ResearchProjectCreateOrConnectWithoutObjectivesInput
    upsert?: ResearchProjectUpsertWithoutObjectivesInput
    connect?: ResearchProjectWhereUniqueInput
    update?: XOR<XOR<ResearchProjectUpdateToOneWithWhereWithoutObjectivesInput, ResearchProjectUpdateWithoutObjectivesInput>, ResearchProjectUncheckedUpdateWithoutObjectivesInput>
  }

  export type ResearchProjectCreateNestedOneWithoutQuestionsInput = {
    create?: XOR<ResearchProjectCreateWithoutQuestionsInput, ResearchProjectUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: ResearchProjectCreateOrConnectWithoutQuestionsInput
    connect?: ResearchProjectWhereUniqueInput
  }

  export type EnumResearchQuestionStatusFieldUpdateOperationsInput = {
    set?: $Enums.ResearchQuestionStatus
  }

  export type ResearchProjectUpdateOneRequiredWithoutQuestionsNestedInput = {
    create?: XOR<ResearchProjectCreateWithoutQuestionsInput, ResearchProjectUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: ResearchProjectCreateOrConnectWithoutQuestionsInput
    upsert?: ResearchProjectUpsertWithoutQuestionsInput
    connect?: ResearchProjectWhereUniqueInput
    update?: XOR<XOR<ResearchProjectUpdateToOneWithWhereWithoutQuestionsInput, ResearchProjectUpdateWithoutQuestionsInput>, ResearchProjectUncheckedUpdateWithoutQuestionsInput>
  }

  export type ResearchProjectCreateNestedOneWithoutTagsInput = {
    create?: XOR<ResearchProjectCreateWithoutTagsInput, ResearchProjectUncheckedCreateWithoutTagsInput>
    connectOrCreate?: ResearchProjectCreateOrConnectWithoutTagsInput
    connect?: ResearchProjectWhereUniqueInput
  }

  export type ResearchProjectUpdateOneRequiredWithoutTagsNestedInput = {
    create?: XOR<ResearchProjectCreateWithoutTagsInput, ResearchProjectUncheckedCreateWithoutTagsInput>
    connectOrCreate?: ResearchProjectCreateOrConnectWithoutTagsInput
    upsert?: ResearchProjectUpsertWithoutTagsInput
    connect?: ResearchProjectWhereUniqueInput
    update?: XOR<XOR<ResearchProjectUpdateToOneWithWhereWithoutTagsInput, ResearchProjectUpdateWithoutTagsInput>, ResearchProjectUncheckedUpdateWithoutTagsInput>
  }

  export type ResearchProjectCreateNestedOneWithoutActivitiesInput = {
    create?: XOR<ResearchProjectCreateWithoutActivitiesInput, ResearchProjectUncheckedCreateWithoutActivitiesInput>
    connectOrCreate?: ResearchProjectCreateOrConnectWithoutActivitiesInput
    connect?: ResearchProjectWhereUniqueInput
  }

  export type EnumProjectActivityTypeFieldUpdateOperationsInput = {
    set?: $Enums.ProjectActivityType
  }

  export type ResearchProjectUpdateOneRequiredWithoutActivitiesNestedInput = {
    create?: XOR<ResearchProjectCreateWithoutActivitiesInput, ResearchProjectUncheckedCreateWithoutActivitiesInput>
    connectOrCreate?: ResearchProjectCreateOrConnectWithoutActivitiesInput
    upsert?: ResearchProjectUpsertWithoutActivitiesInput
    connect?: ResearchProjectWhereUniqueInput
    update?: XOR<XOR<ResearchProjectUpdateToOneWithWhereWithoutActivitiesInput, ResearchProjectUpdateWithoutActivitiesInput>, ResearchProjectUncheckedUpdateWithoutActivitiesInput>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumProjectStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectStatus | EnumProjectStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectStatus[] | ListEnumProjectStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectStatus[] | ListEnumProjectStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectStatusFilter<$PrismaModel> | $Enums.ProjectStatus
  }

  export type NestedEnumProjectPriorityFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectPriority | EnumProjectPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectPriority[] | ListEnumProjectPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectPriority[] | ListEnumProjectPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectPriorityFilter<$PrismaModel> | $Enums.ProjectPriority
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumProjectStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectStatus | EnumProjectStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectStatus[] | ListEnumProjectStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectStatus[] | ListEnumProjectStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProjectStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProjectStatusFilter<$PrismaModel>
    _max?: NestedEnumProjectStatusFilter<$PrismaModel>
  }

  export type NestedEnumProjectPriorityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectPriority | EnumProjectPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectPriority[] | ListEnumProjectPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectPriority[] | ListEnumProjectPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectPriorityWithAggregatesFilter<$PrismaModel> | $Enums.ProjectPriority
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProjectPriorityFilter<$PrismaModel>
    _max?: NestedEnumProjectPriorityFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumObjectiveStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ObjectiveStatus | EnumObjectiveStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ObjectiveStatus[] | ListEnumObjectiveStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObjectiveStatus[] | ListEnumObjectiveStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumObjectiveStatusFilter<$PrismaModel> | $Enums.ObjectiveStatus
  }

  export type NestedEnumObjectiveStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ObjectiveStatus | EnumObjectiveStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ObjectiveStatus[] | ListEnumObjectiveStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ObjectiveStatus[] | ListEnumObjectiveStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumObjectiveStatusWithAggregatesFilter<$PrismaModel> | $Enums.ObjectiveStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumObjectiveStatusFilter<$PrismaModel>
    _max?: NestedEnumObjectiveStatusFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumResearchQuestionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ResearchQuestionStatus | EnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResearchQuestionStatus[] | ListEnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResearchQuestionStatus[] | ListEnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResearchQuestionStatusFilter<$PrismaModel> | $Enums.ResearchQuestionStatus
  }

  export type NestedEnumResearchQuestionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ResearchQuestionStatus | EnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ResearchQuestionStatus[] | ListEnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResearchQuestionStatus[] | ListEnumResearchQuestionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumResearchQuestionStatusWithAggregatesFilter<$PrismaModel> | $Enums.ResearchQuestionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumResearchQuestionStatusFilter<$PrismaModel>
    _max?: NestedEnumResearchQuestionStatusFilter<$PrismaModel>
  }

  export type NestedEnumProjectActivityTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectActivityType | EnumProjectActivityTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectActivityType[] | ListEnumProjectActivityTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectActivityType[] | ListEnumProjectActivityTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectActivityTypeFilter<$PrismaModel> | $Enums.ProjectActivityType
  }

  export type NestedEnumProjectActivityTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectActivityType | EnumProjectActivityTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ProjectActivityType[] | ListEnumProjectActivityTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProjectActivityType[] | ListEnumProjectActivityTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumProjectActivityTypeWithAggregatesFilter<$PrismaModel> | $Enums.ProjectActivityType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProjectActivityTypeFilter<$PrismaModel>
    _max?: NestedEnumProjectActivityTypeFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type ProjectObjectiveCreateWithoutProjectInput = {
    id?: string
    title: string
    description?: string | null
    status?: $Enums.ObjectiveStatus
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProjectObjectiveUncheckedCreateWithoutProjectInput = {
    id?: string
    title: string
    description?: string | null
    status?: $Enums.ObjectiveStatus
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProjectObjectiveCreateOrConnectWithoutProjectInput = {
    where: ProjectObjectiveWhereUniqueInput
    create: XOR<ProjectObjectiveCreateWithoutProjectInput, ProjectObjectiveUncheckedCreateWithoutProjectInput>
  }

  export type ProjectObjectiveCreateManyProjectInputEnvelope = {
    data: ProjectObjectiveCreateManyProjectInput | ProjectObjectiveCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type ResearchQuestionCreateWithoutProjectInput = {
    id?: string
    question: string
    description?: string | null
    position?: number
    status?: $Enums.ResearchQuestionStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResearchQuestionUncheckedCreateWithoutProjectInput = {
    id?: string
    question: string
    description?: string | null
    position?: number
    status?: $Enums.ResearchQuestionStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResearchQuestionCreateOrConnectWithoutProjectInput = {
    where: ResearchQuestionWhereUniqueInput
    create: XOR<ResearchQuestionCreateWithoutProjectInput, ResearchQuestionUncheckedCreateWithoutProjectInput>
  }

  export type ResearchQuestionCreateManyProjectInputEnvelope = {
    data: ResearchQuestionCreateManyProjectInput | ResearchQuestionCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type ProjectTagCreateWithoutProjectInput = {
    id?: string
    name: string
    normalizedName: string
    createdAt?: Date | string
  }

  export type ProjectTagUncheckedCreateWithoutProjectInput = {
    id?: string
    name: string
    normalizedName: string
    createdAt?: Date | string
  }

  export type ProjectTagCreateOrConnectWithoutProjectInput = {
    where: ProjectTagWhereUniqueInput
    create: XOR<ProjectTagCreateWithoutProjectInput, ProjectTagUncheckedCreateWithoutProjectInput>
  }

  export type ProjectTagCreateManyProjectInputEnvelope = {
    data: ProjectTagCreateManyProjectInput | ProjectTagCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type ProjectActivityCreateWithoutProjectInput = {
    id?: string
    userId: string
    activityType: $Enums.ProjectActivityType
    description: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ProjectActivityUncheckedCreateWithoutProjectInput = {
    id?: string
    userId: string
    activityType: $Enums.ProjectActivityType
    description: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ProjectActivityCreateOrConnectWithoutProjectInput = {
    where: ProjectActivityWhereUniqueInput
    create: XOR<ProjectActivityCreateWithoutProjectInput, ProjectActivityUncheckedCreateWithoutProjectInput>
  }

  export type ProjectActivityCreateManyProjectInputEnvelope = {
    data: ProjectActivityCreateManyProjectInput | ProjectActivityCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type ProjectObjectiveUpsertWithWhereUniqueWithoutProjectInput = {
    where: ProjectObjectiveWhereUniqueInput
    update: XOR<ProjectObjectiveUpdateWithoutProjectInput, ProjectObjectiveUncheckedUpdateWithoutProjectInput>
    create: XOR<ProjectObjectiveCreateWithoutProjectInput, ProjectObjectiveUncheckedCreateWithoutProjectInput>
  }

  export type ProjectObjectiveUpdateWithWhereUniqueWithoutProjectInput = {
    where: ProjectObjectiveWhereUniqueInput
    data: XOR<ProjectObjectiveUpdateWithoutProjectInput, ProjectObjectiveUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectObjectiveUpdateManyWithWhereWithoutProjectInput = {
    where: ProjectObjectiveScalarWhereInput
    data: XOR<ProjectObjectiveUpdateManyMutationInput, ProjectObjectiveUncheckedUpdateManyWithoutProjectInput>
  }

  export type ProjectObjectiveScalarWhereInput = {
    AND?: ProjectObjectiveScalarWhereInput | ProjectObjectiveScalarWhereInput[]
    OR?: ProjectObjectiveScalarWhereInput[]
    NOT?: ProjectObjectiveScalarWhereInput | ProjectObjectiveScalarWhereInput[]
    id?: UuidFilter<"ProjectObjective"> | string
    projectId?: UuidFilter<"ProjectObjective"> | string
    title?: StringFilter<"ProjectObjective"> | string
    description?: StringNullableFilter<"ProjectObjective"> | string | null
    status?: EnumObjectiveStatusFilter<"ProjectObjective"> | $Enums.ObjectiveStatus
    position?: IntFilter<"ProjectObjective"> | number
    createdAt?: DateTimeFilter<"ProjectObjective"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectObjective"> | Date | string
  }

  export type ResearchQuestionUpsertWithWhereUniqueWithoutProjectInput = {
    where: ResearchQuestionWhereUniqueInput
    update: XOR<ResearchQuestionUpdateWithoutProjectInput, ResearchQuestionUncheckedUpdateWithoutProjectInput>
    create: XOR<ResearchQuestionCreateWithoutProjectInput, ResearchQuestionUncheckedCreateWithoutProjectInput>
  }

  export type ResearchQuestionUpdateWithWhereUniqueWithoutProjectInput = {
    where: ResearchQuestionWhereUniqueInput
    data: XOR<ResearchQuestionUpdateWithoutProjectInput, ResearchQuestionUncheckedUpdateWithoutProjectInput>
  }

  export type ResearchQuestionUpdateManyWithWhereWithoutProjectInput = {
    where: ResearchQuestionScalarWhereInput
    data: XOR<ResearchQuestionUpdateManyMutationInput, ResearchQuestionUncheckedUpdateManyWithoutProjectInput>
  }

  export type ResearchQuestionScalarWhereInput = {
    AND?: ResearchQuestionScalarWhereInput | ResearchQuestionScalarWhereInput[]
    OR?: ResearchQuestionScalarWhereInput[]
    NOT?: ResearchQuestionScalarWhereInput | ResearchQuestionScalarWhereInput[]
    id?: UuidFilter<"ResearchQuestion"> | string
    projectId?: UuidFilter<"ResearchQuestion"> | string
    question?: StringFilter<"ResearchQuestion"> | string
    description?: StringNullableFilter<"ResearchQuestion"> | string | null
    position?: IntFilter<"ResearchQuestion"> | number
    status?: EnumResearchQuestionStatusFilter<"ResearchQuestion"> | $Enums.ResearchQuestionStatus
    createdAt?: DateTimeFilter<"ResearchQuestion"> | Date | string
    updatedAt?: DateTimeFilter<"ResearchQuestion"> | Date | string
  }

  export type ProjectTagUpsertWithWhereUniqueWithoutProjectInput = {
    where: ProjectTagWhereUniqueInput
    update: XOR<ProjectTagUpdateWithoutProjectInput, ProjectTagUncheckedUpdateWithoutProjectInput>
    create: XOR<ProjectTagCreateWithoutProjectInput, ProjectTagUncheckedCreateWithoutProjectInput>
  }

  export type ProjectTagUpdateWithWhereUniqueWithoutProjectInput = {
    where: ProjectTagWhereUniqueInput
    data: XOR<ProjectTagUpdateWithoutProjectInput, ProjectTagUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectTagUpdateManyWithWhereWithoutProjectInput = {
    where: ProjectTagScalarWhereInput
    data: XOR<ProjectTagUpdateManyMutationInput, ProjectTagUncheckedUpdateManyWithoutProjectInput>
  }

  export type ProjectTagScalarWhereInput = {
    AND?: ProjectTagScalarWhereInput | ProjectTagScalarWhereInput[]
    OR?: ProjectTagScalarWhereInput[]
    NOT?: ProjectTagScalarWhereInput | ProjectTagScalarWhereInput[]
    id?: UuidFilter<"ProjectTag"> | string
    projectId?: UuidFilter<"ProjectTag"> | string
    name?: StringFilter<"ProjectTag"> | string
    normalizedName?: StringFilter<"ProjectTag"> | string
    createdAt?: DateTimeFilter<"ProjectTag"> | Date | string
  }

  export type ProjectActivityUpsertWithWhereUniqueWithoutProjectInput = {
    where: ProjectActivityWhereUniqueInput
    update: XOR<ProjectActivityUpdateWithoutProjectInput, ProjectActivityUncheckedUpdateWithoutProjectInput>
    create: XOR<ProjectActivityCreateWithoutProjectInput, ProjectActivityUncheckedCreateWithoutProjectInput>
  }

  export type ProjectActivityUpdateWithWhereUniqueWithoutProjectInput = {
    where: ProjectActivityWhereUniqueInput
    data: XOR<ProjectActivityUpdateWithoutProjectInput, ProjectActivityUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectActivityUpdateManyWithWhereWithoutProjectInput = {
    where: ProjectActivityScalarWhereInput
    data: XOR<ProjectActivityUpdateManyMutationInput, ProjectActivityUncheckedUpdateManyWithoutProjectInput>
  }

  export type ProjectActivityScalarWhereInput = {
    AND?: ProjectActivityScalarWhereInput | ProjectActivityScalarWhereInput[]
    OR?: ProjectActivityScalarWhereInput[]
    NOT?: ProjectActivityScalarWhereInput | ProjectActivityScalarWhereInput[]
    id?: UuidFilter<"ProjectActivity"> | string
    projectId?: UuidFilter<"ProjectActivity"> | string
    userId?: UuidFilter<"ProjectActivity"> | string
    activityType?: EnumProjectActivityTypeFilter<"ProjectActivity"> | $Enums.ProjectActivityType
    description?: StringFilter<"ProjectActivity"> | string
    metadata?: JsonNullableFilter<"ProjectActivity">
    createdAt?: DateTimeFilter<"ProjectActivity"> | Date | string
  }

  export type ResearchProjectCreateWithoutObjectivesInput = {
    id?: string
    userId: string
    title: string
    slug?: string | null
    description?: string | null
    researchDomain: string
    researchSubDomain?: string | null
    methodology?: string | null
    hypothesis?: string | null
    status?: $Enums.ProjectStatus
    priority?: $Enums.ProjectPriority
    startDate?: Date | string | null
    targetCompletionDate?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    deletedAt?: Date | string | null
    questions?: ResearchQuestionCreateNestedManyWithoutProjectInput
    tags?: ProjectTagCreateNestedManyWithoutProjectInput
    activities?: ProjectActivityCreateNestedManyWithoutProjectInput
  }

  export type ResearchProjectUncheckedCreateWithoutObjectivesInput = {
    id?: string
    userId: string
    title: string
    slug?: string | null
    description?: string | null
    researchDomain: string
    researchSubDomain?: string | null
    methodology?: string | null
    hypothesis?: string | null
    status?: $Enums.ProjectStatus
    priority?: $Enums.ProjectPriority
    startDate?: Date | string | null
    targetCompletionDate?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    deletedAt?: Date | string | null
    questions?: ResearchQuestionUncheckedCreateNestedManyWithoutProjectInput
    tags?: ProjectTagUncheckedCreateNestedManyWithoutProjectInput
    activities?: ProjectActivityUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ResearchProjectCreateOrConnectWithoutObjectivesInput = {
    where: ResearchProjectWhereUniqueInput
    create: XOR<ResearchProjectCreateWithoutObjectivesInput, ResearchProjectUncheckedCreateWithoutObjectivesInput>
  }

  export type ResearchProjectUpsertWithoutObjectivesInput = {
    update: XOR<ResearchProjectUpdateWithoutObjectivesInput, ResearchProjectUncheckedUpdateWithoutObjectivesInput>
    create: XOR<ResearchProjectCreateWithoutObjectivesInput, ResearchProjectUncheckedCreateWithoutObjectivesInput>
    where?: ResearchProjectWhereInput
  }

  export type ResearchProjectUpdateToOneWithWhereWithoutObjectivesInput = {
    where?: ResearchProjectWhereInput
    data: XOR<ResearchProjectUpdateWithoutObjectivesInput, ResearchProjectUncheckedUpdateWithoutObjectivesInput>
  }

  export type ResearchProjectUpdateWithoutObjectivesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    questions?: ResearchQuestionUpdateManyWithoutProjectNestedInput
    tags?: ProjectTagUpdateManyWithoutProjectNestedInput
    activities?: ProjectActivityUpdateManyWithoutProjectNestedInput
  }

  export type ResearchProjectUncheckedUpdateWithoutObjectivesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    questions?: ResearchQuestionUncheckedUpdateManyWithoutProjectNestedInput
    tags?: ProjectTagUncheckedUpdateManyWithoutProjectNestedInput
    activities?: ProjectActivityUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ResearchProjectCreateWithoutQuestionsInput = {
    id?: string
    userId: string
    title: string
    slug?: string | null
    description?: string | null
    researchDomain: string
    researchSubDomain?: string | null
    methodology?: string | null
    hypothesis?: string | null
    status?: $Enums.ProjectStatus
    priority?: $Enums.ProjectPriority
    startDate?: Date | string | null
    targetCompletionDate?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    deletedAt?: Date | string | null
    objectives?: ProjectObjectiveCreateNestedManyWithoutProjectInput
    tags?: ProjectTagCreateNestedManyWithoutProjectInput
    activities?: ProjectActivityCreateNestedManyWithoutProjectInput
  }

  export type ResearchProjectUncheckedCreateWithoutQuestionsInput = {
    id?: string
    userId: string
    title: string
    slug?: string | null
    description?: string | null
    researchDomain: string
    researchSubDomain?: string | null
    methodology?: string | null
    hypothesis?: string | null
    status?: $Enums.ProjectStatus
    priority?: $Enums.ProjectPriority
    startDate?: Date | string | null
    targetCompletionDate?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    deletedAt?: Date | string | null
    objectives?: ProjectObjectiveUncheckedCreateNestedManyWithoutProjectInput
    tags?: ProjectTagUncheckedCreateNestedManyWithoutProjectInput
    activities?: ProjectActivityUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ResearchProjectCreateOrConnectWithoutQuestionsInput = {
    where: ResearchProjectWhereUniqueInput
    create: XOR<ResearchProjectCreateWithoutQuestionsInput, ResearchProjectUncheckedCreateWithoutQuestionsInput>
  }

  export type ResearchProjectUpsertWithoutQuestionsInput = {
    update: XOR<ResearchProjectUpdateWithoutQuestionsInput, ResearchProjectUncheckedUpdateWithoutQuestionsInput>
    create: XOR<ResearchProjectCreateWithoutQuestionsInput, ResearchProjectUncheckedCreateWithoutQuestionsInput>
    where?: ResearchProjectWhereInput
  }

  export type ResearchProjectUpdateToOneWithWhereWithoutQuestionsInput = {
    where?: ResearchProjectWhereInput
    data: XOR<ResearchProjectUpdateWithoutQuestionsInput, ResearchProjectUncheckedUpdateWithoutQuestionsInput>
  }

  export type ResearchProjectUpdateWithoutQuestionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    objectives?: ProjectObjectiveUpdateManyWithoutProjectNestedInput
    tags?: ProjectTagUpdateManyWithoutProjectNestedInput
    activities?: ProjectActivityUpdateManyWithoutProjectNestedInput
  }

  export type ResearchProjectUncheckedUpdateWithoutQuestionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    objectives?: ProjectObjectiveUncheckedUpdateManyWithoutProjectNestedInput
    tags?: ProjectTagUncheckedUpdateManyWithoutProjectNestedInput
    activities?: ProjectActivityUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ResearchProjectCreateWithoutTagsInput = {
    id?: string
    userId: string
    title: string
    slug?: string | null
    description?: string | null
    researchDomain: string
    researchSubDomain?: string | null
    methodology?: string | null
    hypothesis?: string | null
    status?: $Enums.ProjectStatus
    priority?: $Enums.ProjectPriority
    startDate?: Date | string | null
    targetCompletionDate?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    deletedAt?: Date | string | null
    objectives?: ProjectObjectiveCreateNestedManyWithoutProjectInput
    questions?: ResearchQuestionCreateNestedManyWithoutProjectInput
    activities?: ProjectActivityCreateNestedManyWithoutProjectInput
  }

  export type ResearchProjectUncheckedCreateWithoutTagsInput = {
    id?: string
    userId: string
    title: string
    slug?: string | null
    description?: string | null
    researchDomain: string
    researchSubDomain?: string | null
    methodology?: string | null
    hypothesis?: string | null
    status?: $Enums.ProjectStatus
    priority?: $Enums.ProjectPriority
    startDate?: Date | string | null
    targetCompletionDate?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    deletedAt?: Date | string | null
    objectives?: ProjectObjectiveUncheckedCreateNestedManyWithoutProjectInput
    questions?: ResearchQuestionUncheckedCreateNestedManyWithoutProjectInput
    activities?: ProjectActivityUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ResearchProjectCreateOrConnectWithoutTagsInput = {
    where: ResearchProjectWhereUniqueInput
    create: XOR<ResearchProjectCreateWithoutTagsInput, ResearchProjectUncheckedCreateWithoutTagsInput>
  }

  export type ResearchProjectUpsertWithoutTagsInput = {
    update: XOR<ResearchProjectUpdateWithoutTagsInput, ResearchProjectUncheckedUpdateWithoutTagsInput>
    create: XOR<ResearchProjectCreateWithoutTagsInput, ResearchProjectUncheckedCreateWithoutTagsInput>
    where?: ResearchProjectWhereInput
  }

  export type ResearchProjectUpdateToOneWithWhereWithoutTagsInput = {
    where?: ResearchProjectWhereInput
    data: XOR<ResearchProjectUpdateWithoutTagsInput, ResearchProjectUncheckedUpdateWithoutTagsInput>
  }

  export type ResearchProjectUpdateWithoutTagsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    objectives?: ProjectObjectiveUpdateManyWithoutProjectNestedInput
    questions?: ResearchQuestionUpdateManyWithoutProjectNestedInput
    activities?: ProjectActivityUpdateManyWithoutProjectNestedInput
  }

  export type ResearchProjectUncheckedUpdateWithoutTagsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    objectives?: ProjectObjectiveUncheckedUpdateManyWithoutProjectNestedInput
    questions?: ResearchQuestionUncheckedUpdateManyWithoutProjectNestedInput
    activities?: ProjectActivityUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ResearchProjectCreateWithoutActivitiesInput = {
    id?: string
    userId: string
    title: string
    slug?: string | null
    description?: string | null
    researchDomain: string
    researchSubDomain?: string | null
    methodology?: string | null
    hypothesis?: string | null
    status?: $Enums.ProjectStatus
    priority?: $Enums.ProjectPriority
    startDate?: Date | string | null
    targetCompletionDate?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    deletedAt?: Date | string | null
    objectives?: ProjectObjectiveCreateNestedManyWithoutProjectInput
    questions?: ResearchQuestionCreateNestedManyWithoutProjectInput
    tags?: ProjectTagCreateNestedManyWithoutProjectInput
  }

  export type ResearchProjectUncheckedCreateWithoutActivitiesInput = {
    id?: string
    userId: string
    title: string
    slug?: string | null
    description?: string | null
    researchDomain: string
    researchSubDomain?: string | null
    methodology?: string | null
    hypothesis?: string | null
    status?: $Enums.ProjectStatus
    priority?: $Enums.ProjectPriority
    startDate?: Date | string | null
    targetCompletionDate?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    deletedAt?: Date | string | null
    objectives?: ProjectObjectiveUncheckedCreateNestedManyWithoutProjectInput
    questions?: ResearchQuestionUncheckedCreateNestedManyWithoutProjectInput
    tags?: ProjectTagUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ResearchProjectCreateOrConnectWithoutActivitiesInput = {
    where: ResearchProjectWhereUniqueInput
    create: XOR<ResearchProjectCreateWithoutActivitiesInput, ResearchProjectUncheckedCreateWithoutActivitiesInput>
  }

  export type ResearchProjectUpsertWithoutActivitiesInput = {
    update: XOR<ResearchProjectUpdateWithoutActivitiesInput, ResearchProjectUncheckedUpdateWithoutActivitiesInput>
    create: XOR<ResearchProjectCreateWithoutActivitiesInput, ResearchProjectUncheckedCreateWithoutActivitiesInput>
    where?: ResearchProjectWhereInput
  }

  export type ResearchProjectUpdateToOneWithWhereWithoutActivitiesInput = {
    where?: ResearchProjectWhereInput
    data: XOR<ResearchProjectUpdateWithoutActivitiesInput, ResearchProjectUncheckedUpdateWithoutActivitiesInput>
  }

  export type ResearchProjectUpdateWithoutActivitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    objectives?: ProjectObjectiveUpdateManyWithoutProjectNestedInput
    questions?: ResearchQuestionUpdateManyWithoutProjectNestedInput
    tags?: ProjectTagUpdateManyWithoutProjectNestedInput
  }

  export type ResearchProjectUncheckedUpdateWithoutActivitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    researchDomain?: StringFieldUpdateOperationsInput | string
    researchSubDomain?: NullableStringFieldUpdateOperationsInput | string | null
    methodology?: NullableStringFieldUpdateOperationsInput | string | null
    hypothesis?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumProjectStatusFieldUpdateOperationsInput | $Enums.ProjectStatus
    priority?: EnumProjectPriorityFieldUpdateOperationsInput | $Enums.ProjectPriority
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    targetCompletionDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    objectives?: ProjectObjectiveUncheckedUpdateManyWithoutProjectNestedInput
    questions?: ResearchQuestionUncheckedUpdateManyWithoutProjectNestedInput
    tags?: ProjectTagUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectObjectiveCreateManyProjectInput = {
    id?: string
    title: string
    description?: string | null
    status?: $Enums.ObjectiveStatus
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ResearchQuestionCreateManyProjectInput = {
    id?: string
    question: string
    description?: string | null
    position?: number
    status?: $Enums.ResearchQuestionStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProjectTagCreateManyProjectInput = {
    id?: string
    name: string
    normalizedName: string
    createdAt?: Date | string
  }

  export type ProjectActivityCreateManyProjectInput = {
    id?: string
    userId: string
    activityType: $Enums.ProjectActivityType
    description: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ProjectObjectiveUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumObjectiveStatusFieldUpdateOperationsInput | $Enums.ObjectiveStatus
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectObjectiveUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumObjectiveStatusFieldUpdateOperationsInput | $Enums.ObjectiveStatus
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectObjectiveUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumObjectiveStatusFieldUpdateOperationsInput | $Enums.ObjectiveStatus
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResearchQuestionUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    question?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    position?: IntFieldUpdateOperationsInput | number
    status?: EnumResearchQuestionStatusFieldUpdateOperationsInput | $Enums.ResearchQuestionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResearchQuestionUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    question?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    position?: IntFieldUpdateOperationsInput | number
    status?: EnumResearchQuestionStatusFieldUpdateOperationsInput | $Enums.ResearchQuestionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResearchQuestionUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    question?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    position?: IntFieldUpdateOperationsInput | number
    status?: EnumResearchQuestionStatusFieldUpdateOperationsInput | $Enums.ResearchQuestionStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectTagUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectTagUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectTagUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    normalizedName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectActivityUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    activityType?: EnumProjectActivityTypeFieldUpdateOperationsInput | $Enums.ProjectActivityType
    description?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectActivityUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    activityType?: EnumProjectActivityTypeFieldUpdateOperationsInput | $Enums.ProjectActivityType
    description?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectActivityUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    activityType?: EnumProjectActivityTypeFieldUpdateOperationsInput | $Enums.ProjectActivityType
    description?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}