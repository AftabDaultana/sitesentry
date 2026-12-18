
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Organization
 * 
 */
export type Organization = $Result.DefaultSelection<Prisma.$OrganizationPayload>
/**
 * Model OrganizationMember
 * 
 */
export type OrganizationMember = $Result.DefaultSelection<Prisma.$OrganizationMemberPayload>
/**
 * Model RefreshToken
 * 
 */
export type RefreshToken = $Result.DefaultSelection<Prisma.$RefreshTokenPayload>
/**
 * Model DiscoveryCampaign
 * 
 */
export type DiscoveryCampaign = $Result.DefaultSelection<Prisma.$DiscoveryCampaignPayload>
/**
 * Model DiscoveredListing
 * 
 */
export type DiscoveredListing = $Result.DefaultSelection<Prisma.$DiscoveredListingPayload>
/**
 * Model UserEmailConfiguration
 * 
 */
export type UserEmailConfiguration = $Result.DefaultSelection<Prisma.$UserEmailConfigurationPayload>
/**
 * Model OutreachDraft
 * 
 */
export type OutreachDraft = $Result.DefaultSelection<Prisma.$OutreachDraftPayload>
/**
 * Model OutreachFollowUp
 * 
 */
export type OutreachFollowUp = $Result.DefaultSelection<Prisma.$OutreachFollowUpPayload>
/**
 * Model OutreachReply
 * 
 */
export type OutreachReply = $Result.DefaultSelection<Prisma.$OutreachReplyPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserRole: {
  USER: 'USER',
  ADMIN: 'ADMIN'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]


export const UserStatus: {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE'
};

export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus]


export const OrganizationRole: {
  OWNER: 'OWNER',
  MEMBER: 'MEMBER'
};

export type OrganizationRole = (typeof OrganizationRole)[keyof typeof OrganizationRole]


export const OrganizationStatus: {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE'
};

export type OrganizationStatus = (typeof OrganizationStatus)[keyof typeof OrganizationStatus]


export const OrganizationMembershipStatus: {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  REJECTED: 'REJECTED'
};

export type OrganizationMembershipStatus = (typeof OrganizationMembershipStatus)[keyof typeof OrganizationMembershipStatus]


export const CampaignStatus: {
  DRAFT: 'DRAFT',
  RUNNING: 'RUNNING',
  COMPLETED: 'COMPLETED',
  PAUSED: 'PAUSED',
  FAILED: 'FAILED'
};

export type CampaignStatus = (typeof CampaignStatus)[keyof typeof CampaignStatus]


export const DiscoverySourceType: {
  SEARCH_ENGINE: 'SEARCH_ENGINE',
  BUSINESS_DIRECTORY: 'BUSINESS_DIRECTORY',
  MANUAL: 'MANUAL'
};

export type DiscoverySourceType = (typeof DiscoverySourceType)[keyof typeof DiscoverySourceType]


export const OutreachDraftStatus: {
  DRAFT: 'DRAFT',
  READY: 'READY',
  SENT: 'SENT',
  REPLIED: 'REPLIED',
  FAILED: 'FAILED'
};

export type OutreachDraftStatus = (typeof OutreachDraftStatus)[keyof typeof OutreachDraftStatus]

}

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

export type UserStatus = $Enums.UserStatus

export const UserStatus: typeof $Enums.UserStatus

export type OrganizationRole = $Enums.OrganizationRole

export const OrganizationRole: typeof $Enums.OrganizationRole

export type OrganizationStatus = $Enums.OrganizationStatus

export const OrganizationStatus: typeof $Enums.OrganizationStatus

export type OrganizationMembershipStatus = $Enums.OrganizationMembershipStatus

export const OrganizationMembershipStatus: typeof $Enums.OrganizationMembershipStatus

export type CampaignStatus = $Enums.CampaignStatus

export const CampaignStatus: typeof $Enums.CampaignStatus

export type DiscoverySourceType = $Enums.DiscoverySourceType

export const DiscoverySourceType: typeof $Enums.DiscoverySourceType

export type OutreachDraftStatus = $Enums.OutreachDraftStatus

export const OutreachDraftStatus: typeof $Enums.OutreachDraftStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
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
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.organization`: Exposes CRUD operations for the **Organization** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Organizations
    * const organizations = await prisma.organization.findMany()
    * ```
    */
  get organization(): Prisma.OrganizationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.organizationMember`: Exposes CRUD operations for the **OrganizationMember** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OrganizationMembers
    * const organizationMembers = await prisma.organizationMember.findMany()
    * ```
    */
  get organizationMember(): Prisma.OrganizationMemberDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.refreshToken`: Exposes CRUD operations for the **RefreshToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RefreshTokens
    * const refreshTokens = await prisma.refreshToken.findMany()
    * ```
    */
  get refreshToken(): Prisma.RefreshTokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.discoveryCampaign`: Exposes CRUD operations for the **DiscoveryCampaign** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DiscoveryCampaigns
    * const discoveryCampaigns = await prisma.discoveryCampaign.findMany()
    * ```
    */
  get discoveryCampaign(): Prisma.DiscoveryCampaignDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.discoveredListing`: Exposes CRUD operations for the **DiscoveredListing** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DiscoveredListings
    * const discoveredListings = await prisma.discoveredListing.findMany()
    * ```
    */
  get discoveredListing(): Prisma.DiscoveredListingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.userEmailConfiguration`: Exposes CRUD operations for the **UserEmailConfiguration** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UserEmailConfigurations
    * const userEmailConfigurations = await prisma.userEmailConfiguration.findMany()
    * ```
    */
  get userEmailConfiguration(): Prisma.UserEmailConfigurationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.outreachDraft`: Exposes CRUD operations for the **OutreachDraft** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OutreachDrafts
    * const outreachDrafts = await prisma.outreachDraft.findMany()
    * ```
    */
  get outreachDraft(): Prisma.OutreachDraftDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.outreachFollowUp`: Exposes CRUD operations for the **OutreachFollowUp** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OutreachFollowUps
    * const outreachFollowUps = await prisma.outreachFollowUp.findMany()
    * ```
    */
  get outreachFollowUp(): Prisma.OutreachFollowUpDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.outreachReply`: Exposes CRUD operations for the **OutreachReply** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OutreachReplies
    * const outreachReplies = await prisma.outreachReply.findMany()
    * ```
    */
  get outreachReply(): Prisma.OutreachReplyDelegate<ExtArgs, ClientOptions>;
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
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.1
   * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
   */
  export type PrismaVersion = {
    client: string
    engine: string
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
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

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
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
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
    User: 'User',
    Organization: 'Organization',
    OrganizationMember: 'OrganizationMember',
    RefreshToken: 'RefreshToken',
    DiscoveryCampaign: 'DiscoveryCampaign',
    DiscoveredListing: 'DiscoveredListing',
    UserEmailConfiguration: 'UserEmailConfiguration',
    OutreachDraft: 'OutreachDraft',
    OutreachFollowUp: 'OutreachFollowUp',
    OutreachReply: 'OutreachReply'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "organization" | "organizationMember" | "refreshToken" | "discoveryCampaign" | "discoveredListing" | "userEmailConfiguration" | "outreachDraft" | "outreachFollowUp" | "outreachReply"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Organization: {
        payload: Prisma.$OrganizationPayload<ExtArgs>
        fields: Prisma.OrganizationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrganizationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrganizationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          findFirst: {
            args: Prisma.OrganizationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrganizationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          findMany: {
            args: Prisma.OrganizationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>[]
          }
          create: {
            args: Prisma.OrganizationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          createMany: {
            args: Prisma.OrganizationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrganizationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>[]
          }
          delete: {
            args: Prisma.OrganizationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          update: {
            args: Prisma.OrganizationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          deleteMany: {
            args: Prisma.OrganizationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrganizationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrganizationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>[]
          }
          upsert: {
            args: Prisma.OrganizationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationPayload>
          }
          aggregate: {
            args: Prisma.OrganizationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrganization>
          }
          groupBy: {
            args: Prisma.OrganizationGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrganizationGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrganizationCountArgs<ExtArgs>
            result: $Utils.Optional<OrganizationCountAggregateOutputType> | number
          }
        }
      }
      OrganizationMember: {
        payload: Prisma.$OrganizationMemberPayload<ExtArgs>
        fields: Prisma.OrganizationMemberFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrganizationMemberFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationMemberPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrganizationMemberFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationMemberPayload>
          }
          findFirst: {
            args: Prisma.OrganizationMemberFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationMemberPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrganizationMemberFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationMemberPayload>
          }
          findMany: {
            args: Prisma.OrganizationMemberFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationMemberPayload>[]
          }
          create: {
            args: Prisma.OrganizationMemberCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationMemberPayload>
          }
          createMany: {
            args: Prisma.OrganizationMemberCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrganizationMemberCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationMemberPayload>[]
          }
          delete: {
            args: Prisma.OrganizationMemberDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationMemberPayload>
          }
          update: {
            args: Prisma.OrganizationMemberUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationMemberPayload>
          }
          deleteMany: {
            args: Prisma.OrganizationMemberDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrganizationMemberUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrganizationMemberUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationMemberPayload>[]
          }
          upsert: {
            args: Prisma.OrganizationMemberUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationMemberPayload>
          }
          aggregate: {
            args: Prisma.OrganizationMemberAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrganizationMember>
          }
          groupBy: {
            args: Prisma.OrganizationMemberGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrganizationMemberGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrganizationMemberCountArgs<ExtArgs>
            result: $Utils.Optional<OrganizationMemberCountAggregateOutputType> | number
          }
        }
      }
      RefreshToken: {
        payload: Prisma.$RefreshTokenPayload<ExtArgs>
        fields: Prisma.RefreshTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RefreshTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RefreshTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          findFirst: {
            args: Prisma.RefreshTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RefreshTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          findMany: {
            args: Prisma.RefreshTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>[]
          }
          create: {
            args: Prisma.RefreshTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          createMany: {
            args: Prisma.RefreshTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RefreshTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>[]
          }
          delete: {
            args: Prisma.RefreshTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          update: {
            args: Prisma.RefreshTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          deleteMany: {
            args: Prisma.RefreshTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RefreshTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RefreshTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>[]
          }
          upsert: {
            args: Prisma.RefreshTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          aggregate: {
            args: Prisma.RefreshTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRefreshToken>
          }
          groupBy: {
            args: Prisma.RefreshTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<RefreshTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.RefreshTokenCountArgs<ExtArgs>
            result: $Utils.Optional<RefreshTokenCountAggregateOutputType> | number
          }
        }
      }
      DiscoveryCampaign: {
        payload: Prisma.$DiscoveryCampaignPayload<ExtArgs>
        fields: Prisma.DiscoveryCampaignFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DiscoveryCampaignFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryCampaignPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DiscoveryCampaignFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryCampaignPayload>
          }
          findFirst: {
            args: Prisma.DiscoveryCampaignFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryCampaignPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DiscoveryCampaignFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryCampaignPayload>
          }
          findMany: {
            args: Prisma.DiscoveryCampaignFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryCampaignPayload>[]
          }
          create: {
            args: Prisma.DiscoveryCampaignCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryCampaignPayload>
          }
          createMany: {
            args: Prisma.DiscoveryCampaignCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DiscoveryCampaignCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryCampaignPayload>[]
          }
          delete: {
            args: Prisma.DiscoveryCampaignDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryCampaignPayload>
          }
          update: {
            args: Prisma.DiscoveryCampaignUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryCampaignPayload>
          }
          deleteMany: {
            args: Prisma.DiscoveryCampaignDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DiscoveryCampaignUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DiscoveryCampaignUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryCampaignPayload>[]
          }
          upsert: {
            args: Prisma.DiscoveryCampaignUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryCampaignPayload>
          }
          aggregate: {
            args: Prisma.DiscoveryCampaignAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDiscoveryCampaign>
          }
          groupBy: {
            args: Prisma.DiscoveryCampaignGroupByArgs<ExtArgs>
            result: $Utils.Optional<DiscoveryCampaignGroupByOutputType>[]
          }
          count: {
            args: Prisma.DiscoveryCampaignCountArgs<ExtArgs>
            result: $Utils.Optional<DiscoveryCampaignCountAggregateOutputType> | number
          }
        }
      }
      DiscoveredListing: {
        payload: Prisma.$DiscoveredListingPayload<ExtArgs>
        fields: Prisma.DiscoveredListingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DiscoveredListingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveredListingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DiscoveredListingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveredListingPayload>
          }
          findFirst: {
            args: Prisma.DiscoveredListingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveredListingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DiscoveredListingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveredListingPayload>
          }
          findMany: {
            args: Prisma.DiscoveredListingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveredListingPayload>[]
          }
          create: {
            args: Prisma.DiscoveredListingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveredListingPayload>
          }
          createMany: {
            args: Prisma.DiscoveredListingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DiscoveredListingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveredListingPayload>[]
          }
          delete: {
            args: Prisma.DiscoveredListingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveredListingPayload>
          }
          update: {
            args: Prisma.DiscoveredListingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveredListingPayload>
          }
          deleteMany: {
            args: Prisma.DiscoveredListingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DiscoveredListingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DiscoveredListingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveredListingPayload>[]
          }
          upsert: {
            args: Prisma.DiscoveredListingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveredListingPayload>
          }
          aggregate: {
            args: Prisma.DiscoveredListingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDiscoveredListing>
          }
          groupBy: {
            args: Prisma.DiscoveredListingGroupByArgs<ExtArgs>
            result: $Utils.Optional<DiscoveredListingGroupByOutputType>[]
          }
          count: {
            args: Prisma.DiscoveredListingCountArgs<ExtArgs>
            result: $Utils.Optional<DiscoveredListingCountAggregateOutputType> | number
          }
        }
      }
      UserEmailConfiguration: {
        payload: Prisma.$UserEmailConfigurationPayload<ExtArgs>
        fields: Prisma.UserEmailConfigurationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserEmailConfigurationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserEmailConfigurationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserEmailConfigurationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserEmailConfigurationPayload>
          }
          findFirst: {
            args: Prisma.UserEmailConfigurationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserEmailConfigurationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserEmailConfigurationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserEmailConfigurationPayload>
          }
          findMany: {
            args: Prisma.UserEmailConfigurationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserEmailConfigurationPayload>[]
          }
          create: {
            args: Prisma.UserEmailConfigurationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserEmailConfigurationPayload>
          }
          createMany: {
            args: Prisma.UserEmailConfigurationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserEmailConfigurationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserEmailConfigurationPayload>[]
          }
          delete: {
            args: Prisma.UserEmailConfigurationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserEmailConfigurationPayload>
          }
          update: {
            args: Prisma.UserEmailConfigurationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserEmailConfigurationPayload>
          }
          deleteMany: {
            args: Prisma.UserEmailConfigurationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserEmailConfigurationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserEmailConfigurationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserEmailConfigurationPayload>[]
          }
          upsert: {
            args: Prisma.UserEmailConfigurationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserEmailConfigurationPayload>
          }
          aggregate: {
            args: Prisma.UserEmailConfigurationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUserEmailConfiguration>
          }
          groupBy: {
            args: Prisma.UserEmailConfigurationGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserEmailConfigurationGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserEmailConfigurationCountArgs<ExtArgs>
            result: $Utils.Optional<UserEmailConfigurationCountAggregateOutputType> | number
          }
        }
      }
      OutreachDraft: {
        payload: Prisma.$OutreachDraftPayload<ExtArgs>
        fields: Prisma.OutreachDraftFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OutreachDraftFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachDraftPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OutreachDraftFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachDraftPayload>
          }
          findFirst: {
            args: Prisma.OutreachDraftFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachDraftPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OutreachDraftFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachDraftPayload>
          }
          findMany: {
            args: Prisma.OutreachDraftFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachDraftPayload>[]
          }
          create: {
            args: Prisma.OutreachDraftCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachDraftPayload>
          }
          createMany: {
            args: Prisma.OutreachDraftCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OutreachDraftCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachDraftPayload>[]
          }
          delete: {
            args: Prisma.OutreachDraftDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachDraftPayload>
          }
          update: {
            args: Prisma.OutreachDraftUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachDraftPayload>
          }
          deleteMany: {
            args: Prisma.OutreachDraftDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OutreachDraftUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OutreachDraftUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachDraftPayload>[]
          }
          upsert: {
            args: Prisma.OutreachDraftUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachDraftPayload>
          }
          aggregate: {
            args: Prisma.OutreachDraftAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOutreachDraft>
          }
          groupBy: {
            args: Prisma.OutreachDraftGroupByArgs<ExtArgs>
            result: $Utils.Optional<OutreachDraftGroupByOutputType>[]
          }
          count: {
            args: Prisma.OutreachDraftCountArgs<ExtArgs>
            result: $Utils.Optional<OutreachDraftCountAggregateOutputType> | number
          }
        }
      }
      OutreachFollowUp: {
        payload: Prisma.$OutreachFollowUpPayload<ExtArgs>
        fields: Prisma.OutreachFollowUpFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OutreachFollowUpFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachFollowUpPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OutreachFollowUpFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachFollowUpPayload>
          }
          findFirst: {
            args: Prisma.OutreachFollowUpFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachFollowUpPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OutreachFollowUpFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachFollowUpPayload>
          }
          findMany: {
            args: Prisma.OutreachFollowUpFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachFollowUpPayload>[]
          }
          create: {
            args: Prisma.OutreachFollowUpCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachFollowUpPayload>
          }
          createMany: {
            args: Prisma.OutreachFollowUpCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OutreachFollowUpCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachFollowUpPayload>[]
          }
          delete: {
            args: Prisma.OutreachFollowUpDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachFollowUpPayload>
          }
          update: {
            args: Prisma.OutreachFollowUpUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachFollowUpPayload>
          }
          deleteMany: {
            args: Prisma.OutreachFollowUpDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OutreachFollowUpUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OutreachFollowUpUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachFollowUpPayload>[]
          }
          upsert: {
            args: Prisma.OutreachFollowUpUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachFollowUpPayload>
          }
          aggregate: {
            args: Prisma.OutreachFollowUpAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOutreachFollowUp>
          }
          groupBy: {
            args: Prisma.OutreachFollowUpGroupByArgs<ExtArgs>
            result: $Utils.Optional<OutreachFollowUpGroupByOutputType>[]
          }
          count: {
            args: Prisma.OutreachFollowUpCountArgs<ExtArgs>
            result: $Utils.Optional<OutreachFollowUpCountAggregateOutputType> | number
          }
        }
      }
      OutreachReply: {
        payload: Prisma.$OutreachReplyPayload<ExtArgs>
        fields: Prisma.OutreachReplyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OutreachReplyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachReplyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OutreachReplyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachReplyPayload>
          }
          findFirst: {
            args: Prisma.OutreachReplyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachReplyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OutreachReplyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachReplyPayload>
          }
          findMany: {
            args: Prisma.OutreachReplyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachReplyPayload>[]
          }
          create: {
            args: Prisma.OutreachReplyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachReplyPayload>
          }
          createMany: {
            args: Prisma.OutreachReplyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OutreachReplyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachReplyPayload>[]
          }
          delete: {
            args: Prisma.OutreachReplyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachReplyPayload>
          }
          update: {
            args: Prisma.OutreachReplyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachReplyPayload>
          }
          deleteMany: {
            args: Prisma.OutreachReplyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OutreachReplyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OutreachReplyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachReplyPayload>[]
          }
          upsert: {
            args: Prisma.OutreachReplyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutreachReplyPayload>
          }
          aggregate: {
            args: Prisma.OutreachReplyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOutreachReply>
          }
          groupBy: {
            args: Prisma.OutreachReplyGroupByArgs<ExtArgs>
            result: $Utils.Optional<OutreachReplyGroupByOutputType>[]
          }
          count: {
            args: Prisma.OutreachReplyCountArgs<ExtArgs>
            result: $Utils.Optional<OutreachReplyCountAggregateOutputType> | number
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
     * Read more in our [docs](https://pris.ly/d/logging).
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
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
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
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    organization?: OrganizationOmit
    organizationMember?: OrganizationMemberOmit
    refreshToken?: RefreshTokenOmit
    discoveryCampaign?: DiscoveryCampaignOmit
    discoveredListing?: DiscoveredListingOmit
    userEmailConfiguration?: UserEmailConfigurationOmit
    outreachDraft?: OutreachDraftOmit
    outreachFollowUp?: OutreachFollowUpOmit
    outreachReply?: OutreachReplyOmit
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
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    memberships: number
    refreshTokens: number
    createdCampaigns: number
    outreachDrafts: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    memberships?: boolean | UserCountOutputTypeCountMembershipsArgs
    refreshTokens?: boolean | UserCountOutputTypeCountRefreshTokensArgs
    createdCampaigns?: boolean | UserCountOutputTypeCountCreatedCampaignsArgs
    outreachDrafts?: boolean | UserCountOutputTypeCountOutreachDraftsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountMembershipsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrganizationMemberWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountRefreshTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefreshTokenWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountCreatedCampaignsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DiscoveryCampaignWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountOutreachDraftsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutreachDraftWhereInput
  }


  /**
   * Count Type OrganizationCountOutputType
   */

  export type OrganizationCountOutputType = {
    members: number
    discoveryCampaigns: number
    discoveredListings: number
  }

  export type OrganizationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    members?: boolean | OrganizationCountOutputTypeCountMembersArgs
    discoveryCampaigns?: boolean | OrganizationCountOutputTypeCountDiscoveryCampaignsArgs
    discoveredListings?: boolean | OrganizationCountOutputTypeCountDiscoveredListingsArgs
  }

  // Custom InputTypes
  /**
   * OrganizationCountOutputType without action
   */
  export type OrganizationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationCountOutputType
     */
    select?: OrganizationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OrganizationCountOutputType without action
   */
  export type OrganizationCountOutputTypeCountMembersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrganizationMemberWhereInput
  }

  /**
   * OrganizationCountOutputType without action
   */
  export type OrganizationCountOutputTypeCountDiscoveryCampaignsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DiscoveryCampaignWhereInput
  }

  /**
   * OrganizationCountOutputType without action
   */
  export type OrganizationCountOutputTypeCountDiscoveredListingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DiscoveredListingWhereInput
  }


  /**
   * Count Type DiscoveryCampaignCountOutputType
   */

  export type DiscoveryCampaignCountOutputType = {
    discoveredListings: number
  }

  export type DiscoveryCampaignCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    discoveredListings?: boolean | DiscoveryCampaignCountOutputTypeCountDiscoveredListingsArgs
  }

  // Custom InputTypes
  /**
   * DiscoveryCampaignCountOutputType without action
   */
  export type DiscoveryCampaignCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaignCountOutputType
     */
    select?: DiscoveryCampaignCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DiscoveryCampaignCountOutputType without action
   */
  export type DiscoveryCampaignCountOutputTypeCountDiscoveredListingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DiscoveredListingWhereInput
  }


  /**
   * Count Type DiscoveredListingCountOutputType
   */

  export type DiscoveredListingCountOutputType = {
    outreachDrafts: number
  }

  export type DiscoveredListingCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    outreachDrafts?: boolean | DiscoveredListingCountOutputTypeCountOutreachDraftsArgs
  }

  // Custom InputTypes
  /**
   * DiscoveredListingCountOutputType without action
   */
  export type DiscoveredListingCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListingCountOutputType
     */
    select?: DiscoveredListingCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DiscoveredListingCountOutputType without action
   */
  export type DiscoveredListingCountOutputTypeCountOutreachDraftsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutreachDraftWhereInput
  }


  /**
   * Count Type OutreachDraftCountOutputType
   */

  export type OutreachDraftCountOutputType = {
    followUps: number
    replies: number
  }

  export type OutreachDraftCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    followUps?: boolean | OutreachDraftCountOutputTypeCountFollowUpsArgs
    replies?: boolean | OutreachDraftCountOutputTypeCountRepliesArgs
  }

  // Custom InputTypes
  /**
   * OutreachDraftCountOutputType without action
   */
  export type OutreachDraftCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraftCountOutputType
     */
    select?: OutreachDraftCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OutreachDraftCountOutputType without action
   */
  export type OutreachDraftCountOutputTypeCountFollowUpsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutreachFollowUpWhereInput
  }

  /**
   * OutreachDraftCountOutputType without action
   */
  export type OutreachDraftCountOutputTypeCountRepliesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutreachReplyWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    passwordHash: string | null
    name: string | null
    avatarUrl: string | null
    role: $Enums.UserRole | null
    status: $Enums.UserStatus | null
    isEmailVerified: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    passwordHash: string | null
    name: string | null
    avatarUrl: string | null
    role: $Enums.UserRole | null
    status: $Enums.UserStatus | null
    isEmailVerified: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    passwordHash: number
    name: number
    avatarUrl: number
    role: number
    status: number
    isEmailVerified: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    name?: true
    avatarUrl?: true
    role?: true
    status?: true
    isEmailVerified?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    name?: true
    avatarUrl?: true
    role?: true
    status?: true
    isEmailVerified?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    name?: true
    avatarUrl?: true
    role?: true
    status?: true
    isEmailVerified?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    passwordHash: string
    name: string | null
    avatarUrl: string | null
    role: $Enums.UserRole
    status: $Enums.UserStatus
    isEmailVerified: boolean
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    name?: boolean
    avatarUrl?: boolean
    role?: boolean
    status?: boolean
    isEmailVerified?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    memberships?: boolean | User$membershipsArgs<ExtArgs>
    refreshTokens?: boolean | User$refreshTokensArgs<ExtArgs>
    createdCampaigns?: boolean | User$createdCampaignsArgs<ExtArgs>
    emailConfiguration?: boolean | User$emailConfigurationArgs<ExtArgs>
    outreachDrafts?: boolean | User$outreachDraftsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    name?: boolean
    avatarUrl?: boolean
    role?: boolean
    status?: boolean
    isEmailVerified?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    name?: boolean
    avatarUrl?: boolean
    role?: boolean
    status?: boolean
    isEmailVerified?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    name?: boolean
    avatarUrl?: boolean
    role?: boolean
    status?: boolean
    isEmailVerified?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "passwordHash" | "name" | "avatarUrl" | "role" | "status" | "isEmailVerified" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    memberships?: boolean | User$membershipsArgs<ExtArgs>
    refreshTokens?: boolean | User$refreshTokensArgs<ExtArgs>
    createdCampaigns?: boolean | User$createdCampaignsArgs<ExtArgs>
    emailConfiguration?: boolean | User$emailConfigurationArgs<ExtArgs>
    outreachDrafts?: boolean | User$outreachDraftsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      memberships: Prisma.$OrganizationMemberPayload<ExtArgs>[]
      refreshTokens: Prisma.$RefreshTokenPayload<ExtArgs>[]
      createdCampaigns: Prisma.$DiscoveryCampaignPayload<ExtArgs>[]
      emailConfiguration: Prisma.$UserEmailConfigurationPayload<ExtArgs> | null
      outreachDrafts: Prisma.$OutreachDraftPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      passwordHash: string
      name: string | null
      avatarUrl: string | null
      role: $Enums.UserRole
      status: $Enums.UserStatus
      isEmailVerified: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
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
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    memberships<T extends User$membershipsArgs<ExtArgs> = {}>(args?: Subset<T, User$membershipsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    refreshTokens<T extends User$refreshTokensArgs<ExtArgs> = {}>(args?: Subset<T, User$refreshTokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    createdCampaigns<T extends User$createdCampaignsArgs<ExtArgs> = {}>(args?: Subset<T, User$createdCampaignsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    emailConfiguration<T extends User$emailConfigurationArgs<ExtArgs> = {}>(args?: Subset<T, User$emailConfigurationArgs<ExtArgs>>): Prisma__UserEmailConfigurationClient<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    outreachDrafts<T extends User$outreachDraftsArgs<ExtArgs> = {}>(args?: Subset<T, User$outreachDraftsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly avatarUrl: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'UserRole'>
    readonly status: FieldRef<"User", 'UserStatus'>
    readonly isEmailVerified: FieldRef<"User", 'Boolean'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.memberships
   */
  export type User$membershipsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
    where?: OrganizationMemberWhereInput
    orderBy?: OrganizationMemberOrderByWithRelationInput | OrganizationMemberOrderByWithRelationInput[]
    cursor?: OrganizationMemberWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrganizationMemberScalarFieldEnum | OrganizationMemberScalarFieldEnum[]
  }

  /**
   * User.refreshTokens
   */
  export type User$refreshTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    where?: RefreshTokenWhereInput
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    cursor?: RefreshTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * User.createdCampaigns
   */
  export type User$createdCampaignsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
    where?: DiscoveryCampaignWhereInput
    orderBy?: DiscoveryCampaignOrderByWithRelationInput | DiscoveryCampaignOrderByWithRelationInput[]
    cursor?: DiscoveryCampaignWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DiscoveryCampaignScalarFieldEnum | DiscoveryCampaignScalarFieldEnum[]
  }

  /**
   * User.emailConfiguration
   */
  export type User$emailConfigurationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationInclude<ExtArgs> | null
    where?: UserEmailConfigurationWhereInput
  }

  /**
   * User.outreachDrafts
   */
  export type User$outreachDraftsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
    where?: OutreachDraftWhereInput
    orderBy?: OutreachDraftOrderByWithRelationInput | OutreachDraftOrderByWithRelationInput[]
    cursor?: OutreachDraftWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OutreachDraftScalarFieldEnum | OutreachDraftScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Organization
   */

  export type AggregateOrganization = {
    _count: OrganizationCountAggregateOutputType | null
    _min: OrganizationMinAggregateOutputType | null
    _max: OrganizationMaxAggregateOutputType | null
  }

  export type OrganizationMinAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    status: $Enums.OrganizationStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrganizationMaxAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    status: $Enums.OrganizationStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrganizationCountAggregateOutputType = {
    id: number
    name: number
    slug: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OrganizationMinAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrganizationMaxAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrganizationCountAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OrganizationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Organization to aggregate.
     */
    where?: OrganizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Organizations to fetch.
     */
    orderBy?: OrganizationOrderByWithRelationInput | OrganizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrganizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Organizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Organizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Organizations
    **/
    _count?: true | OrganizationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrganizationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrganizationMaxAggregateInputType
  }

  export type GetOrganizationAggregateType<T extends OrganizationAggregateArgs> = {
        [P in keyof T & keyof AggregateOrganization]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrganization[P]>
      : GetScalarType<T[P], AggregateOrganization[P]>
  }




  export type OrganizationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrganizationWhereInput
    orderBy?: OrganizationOrderByWithAggregationInput | OrganizationOrderByWithAggregationInput[]
    by: OrganizationScalarFieldEnum[] | OrganizationScalarFieldEnum
    having?: OrganizationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrganizationCountAggregateInputType | true
    _min?: OrganizationMinAggregateInputType
    _max?: OrganizationMaxAggregateInputType
  }

  export type OrganizationGroupByOutputType = {
    id: string
    name: string
    slug: string
    status: $Enums.OrganizationStatus
    createdAt: Date
    updatedAt: Date
    _count: OrganizationCountAggregateOutputType | null
    _min: OrganizationMinAggregateOutputType | null
    _max: OrganizationMaxAggregateOutputType | null
  }

  type GetOrganizationGroupByPayload<T extends OrganizationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrganizationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrganizationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrganizationGroupByOutputType[P]>
            : GetScalarType<T[P], OrganizationGroupByOutputType[P]>
        }
      >
    >


  export type OrganizationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    members?: boolean | Organization$membersArgs<ExtArgs>
    discoveryCampaigns?: boolean | Organization$discoveryCampaignsArgs<ExtArgs>
    discoveredListings?: boolean | Organization$discoveredListingsArgs<ExtArgs>
    _count?: boolean | OrganizationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["organization"]>

  export type OrganizationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["organization"]>

  export type OrganizationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["organization"]>

  export type OrganizationSelectScalar = {
    id?: boolean
    name?: boolean
    slug?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OrganizationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "slug" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["organization"]>
  export type OrganizationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    members?: boolean | Organization$membersArgs<ExtArgs>
    discoveryCampaigns?: boolean | Organization$discoveryCampaignsArgs<ExtArgs>
    discoveredListings?: boolean | Organization$discoveredListingsArgs<ExtArgs>
    _count?: boolean | OrganizationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OrganizationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type OrganizationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $OrganizationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Organization"
    objects: {
      members: Prisma.$OrganizationMemberPayload<ExtArgs>[]
      discoveryCampaigns: Prisma.$DiscoveryCampaignPayload<ExtArgs>[]
      discoveredListings: Prisma.$DiscoveredListingPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      slug: string
      status: $Enums.OrganizationStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["organization"]>
    composites: {}
  }

  type OrganizationGetPayload<S extends boolean | null | undefined | OrganizationDefaultArgs> = $Result.GetResult<Prisma.$OrganizationPayload, S>

  type OrganizationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrganizationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrganizationCountAggregateInputType | true
    }

  export interface OrganizationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Organization'], meta: { name: 'Organization' } }
    /**
     * Find zero or one Organization that matches the filter.
     * @param {OrganizationFindUniqueArgs} args - Arguments to find a Organization
     * @example
     * // Get one Organization
     * const organization = await prisma.organization.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrganizationFindUniqueArgs>(args: SelectSubset<T, OrganizationFindUniqueArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Organization that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrganizationFindUniqueOrThrowArgs} args - Arguments to find a Organization
     * @example
     * // Get one Organization
     * const organization = await prisma.organization.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrganizationFindUniqueOrThrowArgs>(args: SelectSubset<T, OrganizationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Organization that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationFindFirstArgs} args - Arguments to find a Organization
     * @example
     * // Get one Organization
     * const organization = await prisma.organization.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrganizationFindFirstArgs>(args?: SelectSubset<T, OrganizationFindFirstArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Organization that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationFindFirstOrThrowArgs} args - Arguments to find a Organization
     * @example
     * // Get one Organization
     * const organization = await prisma.organization.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrganizationFindFirstOrThrowArgs>(args?: SelectSubset<T, OrganizationFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Organizations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Organizations
     * const organizations = await prisma.organization.findMany()
     * 
     * // Get first 10 Organizations
     * const organizations = await prisma.organization.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const organizationWithIdOnly = await prisma.organization.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrganizationFindManyArgs>(args?: SelectSubset<T, OrganizationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Organization.
     * @param {OrganizationCreateArgs} args - Arguments to create a Organization.
     * @example
     * // Create one Organization
     * const Organization = await prisma.organization.create({
     *   data: {
     *     // ... data to create a Organization
     *   }
     * })
     * 
     */
    create<T extends OrganizationCreateArgs>(args: SelectSubset<T, OrganizationCreateArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Organizations.
     * @param {OrganizationCreateManyArgs} args - Arguments to create many Organizations.
     * @example
     * // Create many Organizations
     * const organization = await prisma.organization.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrganizationCreateManyArgs>(args?: SelectSubset<T, OrganizationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Organizations and returns the data saved in the database.
     * @param {OrganizationCreateManyAndReturnArgs} args - Arguments to create many Organizations.
     * @example
     * // Create many Organizations
     * const organization = await prisma.organization.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Organizations and only return the `id`
     * const organizationWithIdOnly = await prisma.organization.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrganizationCreateManyAndReturnArgs>(args?: SelectSubset<T, OrganizationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Organization.
     * @param {OrganizationDeleteArgs} args - Arguments to delete one Organization.
     * @example
     * // Delete one Organization
     * const Organization = await prisma.organization.delete({
     *   where: {
     *     // ... filter to delete one Organization
     *   }
     * })
     * 
     */
    delete<T extends OrganizationDeleteArgs>(args: SelectSubset<T, OrganizationDeleteArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Organization.
     * @param {OrganizationUpdateArgs} args - Arguments to update one Organization.
     * @example
     * // Update one Organization
     * const organization = await prisma.organization.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrganizationUpdateArgs>(args: SelectSubset<T, OrganizationUpdateArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Organizations.
     * @param {OrganizationDeleteManyArgs} args - Arguments to filter Organizations to delete.
     * @example
     * // Delete a few Organizations
     * const { count } = await prisma.organization.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrganizationDeleteManyArgs>(args?: SelectSubset<T, OrganizationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Organizations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Organizations
     * const organization = await prisma.organization.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrganizationUpdateManyArgs>(args: SelectSubset<T, OrganizationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Organizations and returns the data updated in the database.
     * @param {OrganizationUpdateManyAndReturnArgs} args - Arguments to update many Organizations.
     * @example
     * // Update many Organizations
     * const organization = await prisma.organization.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Organizations and only return the `id`
     * const organizationWithIdOnly = await prisma.organization.updateManyAndReturn({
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
    updateManyAndReturn<T extends OrganizationUpdateManyAndReturnArgs>(args: SelectSubset<T, OrganizationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Organization.
     * @param {OrganizationUpsertArgs} args - Arguments to update or create a Organization.
     * @example
     * // Update or create a Organization
     * const organization = await prisma.organization.upsert({
     *   create: {
     *     // ... data to create a Organization
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Organization we want to update
     *   }
     * })
     */
    upsert<T extends OrganizationUpsertArgs>(args: SelectSubset<T, OrganizationUpsertArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Organizations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationCountArgs} args - Arguments to filter Organizations to count.
     * @example
     * // Count the number of Organizations
     * const count = await prisma.organization.count({
     *   where: {
     *     // ... the filter for the Organizations we want to count
     *   }
     * })
    **/
    count<T extends OrganizationCountArgs>(
      args?: Subset<T, OrganizationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrganizationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Organization.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OrganizationAggregateArgs>(args: Subset<T, OrganizationAggregateArgs>): Prisma.PrismaPromise<GetOrganizationAggregateType<T>>

    /**
     * Group by Organization.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationGroupByArgs} args - Group by arguments.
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
      T extends OrganizationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrganizationGroupByArgs['orderBy'] }
        : { orderBy?: OrganizationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OrganizationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrganizationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Organization model
   */
  readonly fields: OrganizationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Organization.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrganizationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    members<T extends Organization$membersArgs<ExtArgs> = {}>(args?: Subset<T, Organization$membersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    discoveryCampaigns<T extends Organization$discoveryCampaignsArgs<ExtArgs> = {}>(args?: Subset<T, Organization$discoveryCampaignsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    discoveredListings<T extends Organization$discoveredListingsArgs<ExtArgs> = {}>(args?: Subset<T, Organization$discoveredListingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Organization model
   */
  interface OrganizationFieldRefs {
    readonly id: FieldRef<"Organization", 'String'>
    readonly name: FieldRef<"Organization", 'String'>
    readonly slug: FieldRef<"Organization", 'String'>
    readonly status: FieldRef<"Organization", 'OrganizationStatus'>
    readonly createdAt: FieldRef<"Organization", 'DateTime'>
    readonly updatedAt: FieldRef<"Organization", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Organization findUnique
   */
  export type OrganizationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter, which Organization to fetch.
     */
    where: OrganizationWhereUniqueInput
  }

  /**
   * Organization findUniqueOrThrow
   */
  export type OrganizationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter, which Organization to fetch.
     */
    where: OrganizationWhereUniqueInput
  }

  /**
   * Organization findFirst
   */
  export type OrganizationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter, which Organization to fetch.
     */
    where?: OrganizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Organizations to fetch.
     */
    orderBy?: OrganizationOrderByWithRelationInput | OrganizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Organizations.
     */
    cursor?: OrganizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Organizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Organizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Organizations.
     */
    distinct?: OrganizationScalarFieldEnum | OrganizationScalarFieldEnum[]
  }

  /**
   * Organization findFirstOrThrow
   */
  export type OrganizationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter, which Organization to fetch.
     */
    where?: OrganizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Organizations to fetch.
     */
    orderBy?: OrganizationOrderByWithRelationInput | OrganizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Organizations.
     */
    cursor?: OrganizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Organizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Organizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Organizations.
     */
    distinct?: OrganizationScalarFieldEnum | OrganizationScalarFieldEnum[]
  }

  /**
   * Organization findMany
   */
  export type OrganizationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter, which Organizations to fetch.
     */
    where?: OrganizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Organizations to fetch.
     */
    orderBy?: OrganizationOrderByWithRelationInput | OrganizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Organizations.
     */
    cursor?: OrganizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Organizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Organizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Organizations.
     */
    distinct?: OrganizationScalarFieldEnum | OrganizationScalarFieldEnum[]
  }

  /**
   * Organization create
   */
  export type OrganizationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * The data needed to create a Organization.
     */
    data: XOR<OrganizationCreateInput, OrganizationUncheckedCreateInput>
  }

  /**
   * Organization createMany
   */
  export type OrganizationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Organizations.
     */
    data: OrganizationCreateManyInput | OrganizationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Organization createManyAndReturn
   */
  export type OrganizationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * The data used to create many Organizations.
     */
    data: OrganizationCreateManyInput | OrganizationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Organization update
   */
  export type OrganizationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * The data needed to update a Organization.
     */
    data: XOR<OrganizationUpdateInput, OrganizationUncheckedUpdateInput>
    /**
     * Choose, which Organization to update.
     */
    where: OrganizationWhereUniqueInput
  }

  /**
   * Organization updateMany
   */
  export type OrganizationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Organizations.
     */
    data: XOR<OrganizationUpdateManyMutationInput, OrganizationUncheckedUpdateManyInput>
    /**
     * Filter which Organizations to update
     */
    where?: OrganizationWhereInput
    /**
     * Limit how many Organizations to update.
     */
    limit?: number
  }

  /**
   * Organization updateManyAndReturn
   */
  export type OrganizationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * The data used to update Organizations.
     */
    data: XOR<OrganizationUpdateManyMutationInput, OrganizationUncheckedUpdateManyInput>
    /**
     * Filter which Organizations to update
     */
    where?: OrganizationWhereInput
    /**
     * Limit how many Organizations to update.
     */
    limit?: number
  }

  /**
   * Organization upsert
   */
  export type OrganizationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * The filter to search for the Organization to update in case it exists.
     */
    where: OrganizationWhereUniqueInput
    /**
     * In case the Organization found by the `where` argument doesn't exist, create a new Organization with this data.
     */
    create: XOR<OrganizationCreateInput, OrganizationUncheckedCreateInput>
    /**
     * In case the Organization was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrganizationUpdateInput, OrganizationUncheckedUpdateInput>
  }

  /**
   * Organization delete
   */
  export type OrganizationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
    /**
     * Filter which Organization to delete.
     */
    where: OrganizationWhereUniqueInput
  }

  /**
   * Organization deleteMany
   */
  export type OrganizationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Organizations to delete
     */
    where?: OrganizationWhereInput
    /**
     * Limit how many Organizations to delete.
     */
    limit?: number
  }

  /**
   * Organization.members
   */
  export type Organization$membersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
    where?: OrganizationMemberWhereInput
    orderBy?: OrganizationMemberOrderByWithRelationInput | OrganizationMemberOrderByWithRelationInput[]
    cursor?: OrganizationMemberWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrganizationMemberScalarFieldEnum | OrganizationMemberScalarFieldEnum[]
  }

  /**
   * Organization.discoveryCampaigns
   */
  export type Organization$discoveryCampaignsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
    where?: DiscoveryCampaignWhereInput
    orderBy?: DiscoveryCampaignOrderByWithRelationInput | DiscoveryCampaignOrderByWithRelationInput[]
    cursor?: DiscoveryCampaignWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DiscoveryCampaignScalarFieldEnum | DiscoveryCampaignScalarFieldEnum[]
  }

  /**
   * Organization.discoveredListings
   */
  export type Organization$discoveredListingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
    where?: DiscoveredListingWhereInput
    orderBy?: DiscoveredListingOrderByWithRelationInput | DiscoveredListingOrderByWithRelationInput[]
    cursor?: DiscoveredListingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DiscoveredListingScalarFieldEnum | DiscoveredListingScalarFieldEnum[]
  }

  /**
   * Organization without action
   */
  export type OrganizationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Organization
     */
    select?: OrganizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Organization
     */
    omit?: OrganizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationInclude<ExtArgs> | null
  }


  /**
   * Model OrganizationMember
   */

  export type AggregateOrganizationMember = {
    _count: OrganizationMemberCountAggregateOutputType | null
    _min: OrganizationMemberMinAggregateOutputType | null
    _max: OrganizationMemberMaxAggregateOutputType | null
  }

  export type OrganizationMemberMinAggregateOutputType = {
    id: string | null
    organizationId: string | null
    userId: string | null
    role: $Enums.OrganizationRole | null
    status: $Enums.OrganizationMembershipStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrganizationMemberMaxAggregateOutputType = {
    id: string | null
    organizationId: string | null
    userId: string | null
    role: $Enums.OrganizationRole | null
    status: $Enums.OrganizationMembershipStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrganizationMemberCountAggregateOutputType = {
    id: number
    organizationId: number
    userId: number
    role: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OrganizationMemberMinAggregateInputType = {
    id?: true
    organizationId?: true
    userId?: true
    role?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrganizationMemberMaxAggregateInputType = {
    id?: true
    organizationId?: true
    userId?: true
    role?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrganizationMemberCountAggregateInputType = {
    id?: true
    organizationId?: true
    userId?: true
    role?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OrganizationMemberAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrganizationMember to aggregate.
     */
    where?: OrganizationMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizationMembers to fetch.
     */
    orderBy?: OrganizationMemberOrderByWithRelationInput | OrganizationMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrganizationMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizationMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizationMembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OrganizationMembers
    **/
    _count?: true | OrganizationMemberCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrganizationMemberMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrganizationMemberMaxAggregateInputType
  }

  export type GetOrganizationMemberAggregateType<T extends OrganizationMemberAggregateArgs> = {
        [P in keyof T & keyof AggregateOrganizationMember]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrganizationMember[P]>
      : GetScalarType<T[P], AggregateOrganizationMember[P]>
  }




  export type OrganizationMemberGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrganizationMemberWhereInput
    orderBy?: OrganizationMemberOrderByWithAggregationInput | OrganizationMemberOrderByWithAggregationInput[]
    by: OrganizationMemberScalarFieldEnum[] | OrganizationMemberScalarFieldEnum
    having?: OrganizationMemberScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrganizationMemberCountAggregateInputType | true
    _min?: OrganizationMemberMinAggregateInputType
    _max?: OrganizationMemberMaxAggregateInputType
  }

  export type OrganizationMemberGroupByOutputType = {
    id: string
    organizationId: string
    userId: string
    role: $Enums.OrganizationRole
    status: $Enums.OrganizationMembershipStatus
    createdAt: Date
    updatedAt: Date
    _count: OrganizationMemberCountAggregateOutputType | null
    _min: OrganizationMemberMinAggregateOutputType | null
    _max: OrganizationMemberMaxAggregateOutputType | null
  }

  type GetOrganizationMemberGroupByPayload<T extends OrganizationMemberGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrganizationMemberGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrganizationMemberGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrganizationMemberGroupByOutputType[P]>
            : GetScalarType<T[P], OrganizationMemberGroupByOutputType[P]>
        }
      >
    >


  export type OrganizationMemberSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizationId?: boolean
    userId?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["organizationMember"]>

  export type OrganizationMemberSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizationId?: boolean
    userId?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["organizationMember"]>

  export type OrganizationMemberSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizationId?: boolean
    userId?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["organizationMember"]>

  export type OrganizationMemberSelectScalar = {
    id?: boolean
    organizationId?: boolean
    userId?: boolean
    role?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OrganizationMemberOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "organizationId" | "userId" | "role" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["organizationMember"]>
  export type OrganizationMemberInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type OrganizationMemberIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type OrganizationMemberIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $OrganizationMemberPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OrganizationMember"
    objects: {
      organization: Prisma.$OrganizationPayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      organizationId: string
      userId: string
      role: $Enums.OrganizationRole
      status: $Enums.OrganizationMembershipStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["organizationMember"]>
    composites: {}
  }

  type OrganizationMemberGetPayload<S extends boolean | null | undefined | OrganizationMemberDefaultArgs> = $Result.GetResult<Prisma.$OrganizationMemberPayload, S>

  type OrganizationMemberCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrganizationMemberFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrganizationMemberCountAggregateInputType | true
    }

  export interface OrganizationMemberDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OrganizationMember'], meta: { name: 'OrganizationMember' } }
    /**
     * Find zero or one OrganizationMember that matches the filter.
     * @param {OrganizationMemberFindUniqueArgs} args - Arguments to find a OrganizationMember
     * @example
     * // Get one OrganizationMember
     * const organizationMember = await prisma.organizationMember.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrganizationMemberFindUniqueArgs>(args: SelectSubset<T, OrganizationMemberFindUniqueArgs<ExtArgs>>): Prisma__OrganizationMemberClient<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OrganizationMember that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrganizationMemberFindUniqueOrThrowArgs} args - Arguments to find a OrganizationMember
     * @example
     * // Get one OrganizationMember
     * const organizationMember = await prisma.organizationMember.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrganizationMemberFindUniqueOrThrowArgs>(args: SelectSubset<T, OrganizationMemberFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrganizationMemberClient<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrganizationMember that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationMemberFindFirstArgs} args - Arguments to find a OrganizationMember
     * @example
     * // Get one OrganizationMember
     * const organizationMember = await prisma.organizationMember.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrganizationMemberFindFirstArgs>(args?: SelectSubset<T, OrganizationMemberFindFirstArgs<ExtArgs>>): Prisma__OrganizationMemberClient<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrganizationMember that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationMemberFindFirstOrThrowArgs} args - Arguments to find a OrganizationMember
     * @example
     * // Get one OrganizationMember
     * const organizationMember = await prisma.organizationMember.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrganizationMemberFindFirstOrThrowArgs>(args?: SelectSubset<T, OrganizationMemberFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrganizationMemberClient<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OrganizationMembers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationMemberFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OrganizationMembers
     * const organizationMembers = await prisma.organizationMember.findMany()
     * 
     * // Get first 10 OrganizationMembers
     * const organizationMembers = await prisma.organizationMember.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const organizationMemberWithIdOnly = await prisma.organizationMember.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrganizationMemberFindManyArgs>(args?: SelectSubset<T, OrganizationMemberFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OrganizationMember.
     * @param {OrganizationMemberCreateArgs} args - Arguments to create a OrganizationMember.
     * @example
     * // Create one OrganizationMember
     * const OrganizationMember = await prisma.organizationMember.create({
     *   data: {
     *     // ... data to create a OrganizationMember
     *   }
     * })
     * 
     */
    create<T extends OrganizationMemberCreateArgs>(args: SelectSubset<T, OrganizationMemberCreateArgs<ExtArgs>>): Prisma__OrganizationMemberClient<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OrganizationMembers.
     * @param {OrganizationMemberCreateManyArgs} args - Arguments to create many OrganizationMembers.
     * @example
     * // Create many OrganizationMembers
     * const organizationMember = await prisma.organizationMember.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrganizationMemberCreateManyArgs>(args?: SelectSubset<T, OrganizationMemberCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OrganizationMembers and returns the data saved in the database.
     * @param {OrganizationMemberCreateManyAndReturnArgs} args - Arguments to create many OrganizationMembers.
     * @example
     * // Create many OrganizationMembers
     * const organizationMember = await prisma.organizationMember.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OrganizationMembers and only return the `id`
     * const organizationMemberWithIdOnly = await prisma.organizationMember.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrganizationMemberCreateManyAndReturnArgs>(args?: SelectSubset<T, OrganizationMemberCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OrganizationMember.
     * @param {OrganizationMemberDeleteArgs} args - Arguments to delete one OrganizationMember.
     * @example
     * // Delete one OrganizationMember
     * const OrganizationMember = await prisma.organizationMember.delete({
     *   where: {
     *     // ... filter to delete one OrganizationMember
     *   }
     * })
     * 
     */
    delete<T extends OrganizationMemberDeleteArgs>(args: SelectSubset<T, OrganizationMemberDeleteArgs<ExtArgs>>): Prisma__OrganizationMemberClient<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OrganizationMember.
     * @param {OrganizationMemberUpdateArgs} args - Arguments to update one OrganizationMember.
     * @example
     * // Update one OrganizationMember
     * const organizationMember = await prisma.organizationMember.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrganizationMemberUpdateArgs>(args: SelectSubset<T, OrganizationMemberUpdateArgs<ExtArgs>>): Prisma__OrganizationMemberClient<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OrganizationMembers.
     * @param {OrganizationMemberDeleteManyArgs} args - Arguments to filter OrganizationMembers to delete.
     * @example
     * // Delete a few OrganizationMembers
     * const { count } = await prisma.organizationMember.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrganizationMemberDeleteManyArgs>(args?: SelectSubset<T, OrganizationMemberDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrganizationMembers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationMemberUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OrganizationMembers
     * const organizationMember = await prisma.organizationMember.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrganizationMemberUpdateManyArgs>(args: SelectSubset<T, OrganizationMemberUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrganizationMembers and returns the data updated in the database.
     * @param {OrganizationMemberUpdateManyAndReturnArgs} args - Arguments to update many OrganizationMembers.
     * @example
     * // Update many OrganizationMembers
     * const organizationMember = await prisma.organizationMember.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OrganizationMembers and only return the `id`
     * const organizationMemberWithIdOnly = await prisma.organizationMember.updateManyAndReturn({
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
    updateManyAndReturn<T extends OrganizationMemberUpdateManyAndReturnArgs>(args: SelectSubset<T, OrganizationMemberUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OrganizationMember.
     * @param {OrganizationMemberUpsertArgs} args - Arguments to update or create a OrganizationMember.
     * @example
     * // Update or create a OrganizationMember
     * const organizationMember = await prisma.organizationMember.upsert({
     *   create: {
     *     // ... data to create a OrganizationMember
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OrganizationMember we want to update
     *   }
     * })
     */
    upsert<T extends OrganizationMemberUpsertArgs>(args: SelectSubset<T, OrganizationMemberUpsertArgs<ExtArgs>>): Prisma__OrganizationMemberClient<$Result.GetResult<Prisma.$OrganizationMemberPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OrganizationMembers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationMemberCountArgs} args - Arguments to filter OrganizationMembers to count.
     * @example
     * // Count the number of OrganizationMembers
     * const count = await prisma.organizationMember.count({
     *   where: {
     *     // ... the filter for the OrganizationMembers we want to count
     *   }
     * })
    **/
    count<T extends OrganizationMemberCountArgs>(
      args?: Subset<T, OrganizationMemberCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrganizationMemberCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OrganizationMember.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationMemberAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OrganizationMemberAggregateArgs>(args: Subset<T, OrganizationMemberAggregateArgs>): Prisma.PrismaPromise<GetOrganizationMemberAggregateType<T>>

    /**
     * Group by OrganizationMember.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationMemberGroupByArgs} args - Group by arguments.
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
      T extends OrganizationMemberGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrganizationMemberGroupByArgs['orderBy'] }
        : { orderBy?: OrganizationMemberGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OrganizationMemberGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrganizationMemberGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OrganizationMember model
   */
  readonly fields: OrganizationMemberFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OrganizationMember.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrganizationMemberClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    organization<T extends OrganizationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrganizationDefaultArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the OrganizationMember model
   */
  interface OrganizationMemberFieldRefs {
    readonly id: FieldRef<"OrganizationMember", 'String'>
    readonly organizationId: FieldRef<"OrganizationMember", 'String'>
    readonly userId: FieldRef<"OrganizationMember", 'String'>
    readonly role: FieldRef<"OrganizationMember", 'OrganizationRole'>
    readonly status: FieldRef<"OrganizationMember", 'OrganizationMembershipStatus'>
    readonly createdAt: FieldRef<"OrganizationMember", 'DateTime'>
    readonly updatedAt: FieldRef<"OrganizationMember", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OrganizationMember findUnique
   */
  export type OrganizationMemberFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
    /**
     * Filter, which OrganizationMember to fetch.
     */
    where: OrganizationMemberWhereUniqueInput
  }

  /**
   * OrganizationMember findUniqueOrThrow
   */
  export type OrganizationMemberFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
    /**
     * Filter, which OrganizationMember to fetch.
     */
    where: OrganizationMemberWhereUniqueInput
  }

  /**
   * OrganizationMember findFirst
   */
  export type OrganizationMemberFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
    /**
     * Filter, which OrganizationMember to fetch.
     */
    where?: OrganizationMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizationMembers to fetch.
     */
    orderBy?: OrganizationMemberOrderByWithRelationInput | OrganizationMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrganizationMembers.
     */
    cursor?: OrganizationMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizationMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizationMembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrganizationMembers.
     */
    distinct?: OrganizationMemberScalarFieldEnum | OrganizationMemberScalarFieldEnum[]
  }

  /**
   * OrganizationMember findFirstOrThrow
   */
  export type OrganizationMemberFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
    /**
     * Filter, which OrganizationMember to fetch.
     */
    where?: OrganizationMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizationMembers to fetch.
     */
    orderBy?: OrganizationMemberOrderByWithRelationInput | OrganizationMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrganizationMembers.
     */
    cursor?: OrganizationMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizationMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizationMembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrganizationMembers.
     */
    distinct?: OrganizationMemberScalarFieldEnum | OrganizationMemberScalarFieldEnum[]
  }

  /**
   * OrganizationMember findMany
   */
  export type OrganizationMemberFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
    /**
     * Filter, which OrganizationMembers to fetch.
     */
    where?: OrganizationMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizationMembers to fetch.
     */
    orderBy?: OrganizationMemberOrderByWithRelationInput | OrganizationMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OrganizationMembers.
     */
    cursor?: OrganizationMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizationMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizationMembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrganizationMembers.
     */
    distinct?: OrganizationMemberScalarFieldEnum | OrganizationMemberScalarFieldEnum[]
  }

  /**
   * OrganizationMember create
   */
  export type OrganizationMemberCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
    /**
     * The data needed to create a OrganizationMember.
     */
    data: XOR<OrganizationMemberCreateInput, OrganizationMemberUncheckedCreateInput>
  }

  /**
   * OrganizationMember createMany
   */
  export type OrganizationMemberCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OrganizationMembers.
     */
    data: OrganizationMemberCreateManyInput | OrganizationMemberCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrganizationMember createManyAndReturn
   */
  export type OrganizationMemberCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * The data used to create many OrganizationMembers.
     */
    data: OrganizationMemberCreateManyInput | OrganizationMemberCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrganizationMember update
   */
  export type OrganizationMemberUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
    /**
     * The data needed to update a OrganizationMember.
     */
    data: XOR<OrganizationMemberUpdateInput, OrganizationMemberUncheckedUpdateInput>
    /**
     * Choose, which OrganizationMember to update.
     */
    where: OrganizationMemberWhereUniqueInput
  }

  /**
   * OrganizationMember updateMany
   */
  export type OrganizationMemberUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OrganizationMembers.
     */
    data: XOR<OrganizationMemberUpdateManyMutationInput, OrganizationMemberUncheckedUpdateManyInput>
    /**
     * Filter which OrganizationMembers to update
     */
    where?: OrganizationMemberWhereInput
    /**
     * Limit how many OrganizationMembers to update.
     */
    limit?: number
  }

  /**
   * OrganizationMember updateManyAndReturn
   */
  export type OrganizationMemberUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * The data used to update OrganizationMembers.
     */
    data: XOR<OrganizationMemberUpdateManyMutationInput, OrganizationMemberUncheckedUpdateManyInput>
    /**
     * Filter which OrganizationMembers to update
     */
    where?: OrganizationMemberWhereInput
    /**
     * Limit how many OrganizationMembers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrganizationMember upsert
   */
  export type OrganizationMemberUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
    /**
     * The filter to search for the OrganizationMember to update in case it exists.
     */
    where: OrganizationMemberWhereUniqueInput
    /**
     * In case the OrganizationMember found by the `where` argument doesn't exist, create a new OrganizationMember with this data.
     */
    create: XOR<OrganizationMemberCreateInput, OrganizationMemberUncheckedCreateInput>
    /**
     * In case the OrganizationMember was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrganizationMemberUpdateInput, OrganizationMemberUncheckedUpdateInput>
  }

  /**
   * OrganizationMember delete
   */
  export type OrganizationMemberDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
    /**
     * Filter which OrganizationMember to delete.
     */
    where: OrganizationMemberWhereUniqueInput
  }

  /**
   * OrganizationMember deleteMany
   */
  export type OrganizationMemberDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrganizationMembers to delete
     */
    where?: OrganizationMemberWhereInput
    /**
     * Limit how many OrganizationMembers to delete.
     */
    limit?: number
  }

  /**
   * OrganizationMember without action
   */
  export type OrganizationMemberDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationMember
     */
    select?: OrganizationMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationMember
     */
    omit?: OrganizationMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationMemberInclude<ExtArgs> | null
  }


  /**
   * Model RefreshToken
   */

  export type AggregateRefreshToken = {
    _count: RefreshTokenCountAggregateOutputType | null
    _min: RefreshTokenMinAggregateOutputType | null
    _max: RefreshTokenMaxAggregateOutputType | null
  }

  export type RefreshTokenMinAggregateOutputType = {
    id: string | null
    userId: string | null
    tokenHash: string | null
    familyId: string | null
    expiresAt: Date | null
    createdAt: Date | null
    revokedAt: Date | null
  }

  export type RefreshTokenMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    tokenHash: string | null
    familyId: string | null
    expiresAt: Date | null
    createdAt: Date | null
    revokedAt: Date | null
  }

  export type RefreshTokenCountAggregateOutputType = {
    id: number
    userId: number
    tokenHash: number
    familyId: number
    expiresAt: number
    createdAt: number
    revokedAt: number
    _all: number
  }


  export type RefreshTokenMinAggregateInputType = {
    id?: true
    userId?: true
    tokenHash?: true
    familyId?: true
    expiresAt?: true
    createdAt?: true
    revokedAt?: true
  }

  export type RefreshTokenMaxAggregateInputType = {
    id?: true
    userId?: true
    tokenHash?: true
    familyId?: true
    expiresAt?: true
    createdAt?: true
    revokedAt?: true
  }

  export type RefreshTokenCountAggregateInputType = {
    id?: true
    userId?: true
    tokenHash?: true
    familyId?: true
    expiresAt?: true
    createdAt?: true
    revokedAt?: true
    _all?: true
  }

  export type RefreshTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefreshToken to aggregate.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RefreshTokens
    **/
    _count?: true | RefreshTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RefreshTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RefreshTokenMaxAggregateInputType
  }

  export type GetRefreshTokenAggregateType<T extends RefreshTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateRefreshToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRefreshToken[P]>
      : GetScalarType<T[P], AggregateRefreshToken[P]>
  }




  export type RefreshTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefreshTokenWhereInput
    orderBy?: RefreshTokenOrderByWithAggregationInput | RefreshTokenOrderByWithAggregationInput[]
    by: RefreshTokenScalarFieldEnum[] | RefreshTokenScalarFieldEnum
    having?: RefreshTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RefreshTokenCountAggregateInputType | true
    _min?: RefreshTokenMinAggregateInputType
    _max?: RefreshTokenMaxAggregateInputType
  }

  export type RefreshTokenGroupByOutputType = {
    id: string
    userId: string
    tokenHash: string
    familyId: string
    expiresAt: Date
    createdAt: Date
    revokedAt: Date | null
    _count: RefreshTokenCountAggregateOutputType | null
    _min: RefreshTokenMinAggregateOutputType | null
    _max: RefreshTokenMaxAggregateOutputType | null
  }

  type GetRefreshTokenGroupByPayload<T extends RefreshTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RefreshTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RefreshTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RefreshTokenGroupByOutputType[P]>
            : GetScalarType<T[P], RefreshTokenGroupByOutputType[P]>
        }
      >
    >


  export type RefreshTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    tokenHash?: boolean
    familyId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    revokedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refreshToken"]>

  export type RefreshTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    tokenHash?: boolean
    familyId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    revokedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refreshToken"]>

  export type RefreshTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    tokenHash?: boolean
    familyId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    revokedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refreshToken"]>

  export type RefreshTokenSelectScalar = {
    id?: boolean
    userId?: boolean
    tokenHash?: boolean
    familyId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    revokedAt?: boolean
  }

  export type RefreshTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "tokenHash" | "familyId" | "expiresAt" | "createdAt" | "revokedAt", ExtArgs["result"]["refreshToken"]>
  export type RefreshTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type RefreshTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type RefreshTokenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $RefreshTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RefreshToken"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      tokenHash: string
      familyId: string
      expiresAt: Date
      createdAt: Date
      revokedAt: Date | null
    }, ExtArgs["result"]["refreshToken"]>
    composites: {}
  }

  type RefreshTokenGetPayload<S extends boolean | null | undefined | RefreshTokenDefaultArgs> = $Result.GetResult<Prisma.$RefreshTokenPayload, S>

  type RefreshTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RefreshTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RefreshTokenCountAggregateInputType | true
    }

  export interface RefreshTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RefreshToken'], meta: { name: 'RefreshToken' } }
    /**
     * Find zero or one RefreshToken that matches the filter.
     * @param {RefreshTokenFindUniqueArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RefreshTokenFindUniqueArgs>(args: SelectSubset<T, RefreshTokenFindUniqueArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RefreshToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RefreshTokenFindUniqueOrThrowArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RefreshTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, RefreshTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RefreshToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindFirstArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RefreshTokenFindFirstArgs>(args?: SelectSubset<T, RefreshTokenFindFirstArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RefreshToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindFirstOrThrowArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RefreshTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, RefreshTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RefreshTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RefreshTokens
     * const refreshTokens = await prisma.refreshToken.findMany()
     * 
     * // Get first 10 RefreshTokens
     * const refreshTokens = await prisma.refreshToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const refreshTokenWithIdOnly = await prisma.refreshToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RefreshTokenFindManyArgs>(args?: SelectSubset<T, RefreshTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RefreshToken.
     * @param {RefreshTokenCreateArgs} args - Arguments to create a RefreshToken.
     * @example
     * // Create one RefreshToken
     * const RefreshToken = await prisma.refreshToken.create({
     *   data: {
     *     // ... data to create a RefreshToken
     *   }
     * })
     * 
     */
    create<T extends RefreshTokenCreateArgs>(args: SelectSubset<T, RefreshTokenCreateArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RefreshTokens.
     * @param {RefreshTokenCreateManyArgs} args - Arguments to create many RefreshTokens.
     * @example
     * // Create many RefreshTokens
     * const refreshToken = await prisma.refreshToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RefreshTokenCreateManyArgs>(args?: SelectSubset<T, RefreshTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RefreshTokens and returns the data saved in the database.
     * @param {RefreshTokenCreateManyAndReturnArgs} args - Arguments to create many RefreshTokens.
     * @example
     * // Create many RefreshTokens
     * const refreshToken = await prisma.refreshToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RefreshTokens and only return the `id`
     * const refreshTokenWithIdOnly = await prisma.refreshToken.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RefreshTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, RefreshTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RefreshToken.
     * @param {RefreshTokenDeleteArgs} args - Arguments to delete one RefreshToken.
     * @example
     * // Delete one RefreshToken
     * const RefreshToken = await prisma.refreshToken.delete({
     *   where: {
     *     // ... filter to delete one RefreshToken
     *   }
     * })
     * 
     */
    delete<T extends RefreshTokenDeleteArgs>(args: SelectSubset<T, RefreshTokenDeleteArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RefreshToken.
     * @param {RefreshTokenUpdateArgs} args - Arguments to update one RefreshToken.
     * @example
     * // Update one RefreshToken
     * const refreshToken = await prisma.refreshToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RefreshTokenUpdateArgs>(args: SelectSubset<T, RefreshTokenUpdateArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RefreshTokens.
     * @param {RefreshTokenDeleteManyArgs} args - Arguments to filter RefreshTokens to delete.
     * @example
     * // Delete a few RefreshTokens
     * const { count } = await prisma.refreshToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RefreshTokenDeleteManyArgs>(args?: SelectSubset<T, RefreshTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RefreshTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RefreshTokens
     * const refreshToken = await prisma.refreshToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RefreshTokenUpdateManyArgs>(args: SelectSubset<T, RefreshTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RefreshTokens and returns the data updated in the database.
     * @param {RefreshTokenUpdateManyAndReturnArgs} args - Arguments to update many RefreshTokens.
     * @example
     * // Update many RefreshTokens
     * const refreshToken = await prisma.refreshToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RefreshTokens and only return the `id`
     * const refreshTokenWithIdOnly = await prisma.refreshToken.updateManyAndReturn({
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
    updateManyAndReturn<T extends RefreshTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, RefreshTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RefreshToken.
     * @param {RefreshTokenUpsertArgs} args - Arguments to update or create a RefreshToken.
     * @example
     * // Update or create a RefreshToken
     * const refreshToken = await prisma.refreshToken.upsert({
     *   create: {
     *     // ... data to create a RefreshToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RefreshToken we want to update
     *   }
     * })
     */
    upsert<T extends RefreshTokenUpsertArgs>(args: SelectSubset<T, RefreshTokenUpsertArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RefreshTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenCountArgs} args - Arguments to filter RefreshTokens to count.
     * @example
     * // Count the number of RefreshTokens
     * const count = await prisma.refreshToken.count({
     *   where: {
     *     // ... the filter for the RefreshTokens we want to count
     *   }
     * })
    **/
    count<T extends RefreshTokenCountArgs>(
      args?: Subset<T, RefreshTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RefreshTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RefreshToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RefreshTokenAggregateArgs>(args: Subset<T, RefreshTokenAggregateArgs>): Prisma.PrismaPromise<GetRefreshTokenAggregateType<T>>

    /**
     * Group by RefreshToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenGroupByArgs} args - Group by arguments.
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
      T extends RefreshTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RefreshTokenGroupByArgs['orderBy'] }
        : { orderBy?: RefreshTokenGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RefreshTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRefreshTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RefreshToken model
   */
  readonly fields: RefreshTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RefreshToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RefreshTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the RefreshToken model
   */
  interface RefreshTokenFieldRefs {
    readonly id: FieldRef<"RefreshToken", 'String'>
    readonly userId: FieldRef<"RefreshToken", 'String'>
    readonly tokenHash: FieldRef<"RefreshToken", 'String'>
    readonly familyId: FieldRef<"RefreshToken", 'String'>
    readonly expiresAt: FieldRef<"RefreshToken", 'DateTime'>
    readonly createdAt: FieldRef<"RefreshToken", 'DateTime'>
    readonly revokedAt: FieldRef<"RefreshToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RefreshToken findUnique
   */
  export type RefreshTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken findUniqueOrThrow
   */
  export type RefreshTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken findFirst
   */
  export type RefreshTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefreshTokens.
     */
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken findFirstOrThrow
   */
  export type RefreshTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefreshTokens.
     */
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken findMany
   */
  export type RefreshTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshTokens to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefreshTokens.
     */
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken create
   */
  export type RefreshTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a RefreshToken.
     */
    data: XOR<RefreshTokenCreateInput, RefreshTokenUncheckedCreateInput>
  }

  /**
   * RefreshToken createMany
   */
  export type RefreshTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RefreshTokens.
     */
    data: RefreshTokenCreateManyInput | RefreshTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RefreshToken createManyAndReturn
   */
  export type RefreshTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * The data used to create many RefreshTokens.
     */
    data: RefreshTokenCreateManyInput | RefreshTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RefreshToken update
   */
  export type RefreshTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a RefreshToken.
     */
    data: XOR<RefreshTokenUpdateInput, RefreshTokenUncheckedUpdateInput>
    /**
     * Choose, which RefreshToken to update.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken updateMany
   */
  export type RefreshTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RefreshTokens.
     */
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyInput>
    /**
     * Filter which RefreshTokens to update
     */
    where?: RefreshTokenWhereInput
    /**
     * Limit how many RefreshTokens to update.
     */
    limit?: number
  }

  /**
   * RefreshToken updateManyAndReturn
   */
  export type RefreshTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * The data used to update RefreshTokens.
     */
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyInput>
    /**
     * Filter which RefreshTokens to update
     */
    where?: RefreshTokenWhereInput
    /**
     * Limit how many RefreshTokens to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RefreshToken upsert
   */
  export type RefreshTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the RefreshToken to update in case it exists.
     */
    where: RefreshTokenWhereUniqueInput
    /**
     * In case the RefreshToken found by the `where` argument doesn't exist, create a new RefreshToken with this data.
     */
    create: XOR<RefreshTokenCreateInput, RefreshTokenUncheckedCreateInput>
    /**
     * In case the RefreshToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RefreshTokenUpdateInput, RefreshTokenUncheckedUpdateInput>
  }

  /**
   * RefreshToken delete
   */
  export type RefreshTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter which RefreshToken to delete.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken deleteMany
   */
  export type RefreshTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefreshTokens to delete
     */
    where?: RefreshTokenWhereInput
    /**
     * Limit how many RefreshTokens to delete.
     */
    limit?: number
  }

  /**
   * RefreshToken without action
   */
  export type RefreshTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: RefreshTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
  }


  /**
   * Model DiscoveryCampaign
   */

  export type AggregateDiscoveryCampaign = {
    _count: DiscoveryCampaignCountAggregateOutputType | null
    _avg: DiscoveryCampaignAvgAggregateOutputType | null
    _sum: DiscoveryCampaignSumAggregateOutputType | null
    _min: DiscoveryCampaignMinAggregateOutputType | null
    _max: DiscoveryCampaignMaxAggregateOutputType | null
  }

  export type DiscoveryCampaignAvgAggregateOutputType = {
    maxResults: number | null
    resultsCount: number | null
  }

  export type DiscoveryCampaignSumAggregateOutputType = {
    maxResults: number | null
    resultsCount: number | null
  }

  export type DiscoveryCampaignMinAggregateOutputType = {
    id: string | null
    organizationId: string | null
    createdById: string | null
    name: string | null
    query: string | null
    location: string | null
    niche: string | null
    maxResults: number | null
    resultsCount: number | null
    errorMessage: string | null
    startedAt: Date | null
    completedAt: Date | null
    status: $Enums.CampaignStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DiscoveryCampaignMaxAggregateOutputType = {
    id: string | null
    organizationId: string | null
    createdById: string | null
    name: string | null
    query: string | null
    location: string | null
    niche: string | null
    maxResults: number | null
    resultsCount: number | null
    errorMessage: string | null
    startedAt: Date | null
    completedAt: Date | null
    status: $Enums.CampaignStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DiscoveryCampaignCountAggregateOutputType = {
    id: number
    organizationId: number
    createdById: number
    name: number
    query: number
    location: number
    niche: number
    maxResults: number
    resultsCount: number
    errorMessage: number
    startedAt: number
    completedAt: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DiscoveryCampaignAvgAggregateInputType = {
    maxResults?: true
    resultsCount?: true
  }

  export type DiscoveryCampaignSumAggregateInputType = {
    maxResults?: true
    resultsCount?: true
  }

  export type DiscoveryCampaignMinAggregateInputType = {
    id?: true
    organizationId?: true
    createdById?: true
    name?: true
    query?: true
    location?: true
    niche?: true
    maxResults?: true
    resultsCount?: true
    errorMessage?: true
    startedAt?: true
    completedAt?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DiscoveryCampaignMaxAggregateInputType = {
    id?: true
    organizationId?: true
    createdById?: true
    name?: true
    query?: true
    location?: true
    niche?: true
    maxResults?: true
    resultsCount?: true
    errorMessage?: true
    startedAt?: true
    completedAt?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DiscoveryCampaignCountAggregateInputType = {
    id?: true
    organizationId?: true
    createdById?: true
    name?: true
    query?: true
    location?: true
    niche?: true
    maxResults?: true
    resultsCount?: true
    errorMessage?: true
    startedAt?: true
    completedAt?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DiscoveryCampaignAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DiscoveryCampaign to aggregate.
     */
    where?: DiscoveryCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveryCampaigns to fetch.
     */
    orderBy?: DiscoveryCampaignOrderByWithRelationInput | DiscoveryCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DiscoveryCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveryCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveryCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DiscoveryCampaigns
    **/
    _count?: true | DiscoveryCampaignCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DiscoveryCampaignAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DiscoveryCampaignSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DiscoveryCampaignMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DiscoveryCampaignMaxAggregateInputType
  }

  export type GetDiscoveryCampaignAggregateType<T extends DiscoveryCampaignAggregateArgs> = {
        [P in keyof T & keyof AggregateDiscoveryCampaign]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDiscoveryCampaign[P]>
      : GetScalarType<T[P], AggregateDiscoveryCampaign[P]>
  }




  export type DiscoveryCampaignGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DiscoveryCampaignWhereInput
    orderBy?: DiscoveryCampaignOrderByWithAggregationInput | DiscoveryCampaignOrderByWithAggregationInput[]
    by: DiscoveryCampaignScalarFieldEnum[] | DiscoveryCampaignScalarFieldEnum
    having?: DiscoveryCampaignScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DiscoveryCampaignCountAggregateInputType | true
    _avg?: DiscoveryCampaignAvgAggregateInputType
    _sum?: DiscoveryCampaignSumAggregateInputType
    _min?: DiscoveryCampaignMinAggregateInputType
    _max?: DiscoveryCampaignMaxAggregateInputType
  }

  export type DiscoveryCampaignGroupByOutputType = {
    id: string
    organizationId: string
    createdById: string | null
    name: string
    query: string
    location: string | null
    niche: string | null
    maxResults: number
    resultsCount: number
    errorMessage: string | null
    startedAt: Date | null
    completedAt: Date | null
    status: $Enums.CampaignStatus
    createdAt: Date
    updatedAt: Date
    _count: DiscoveryCampaignCountAggregateOutputType | null
    _avg: DiscoveryCampaignAvgAggregateOutputType | null
    _sum: DiscoveryCampaignSumAggregateOutputType | null
    _min: DiscoveryCampaignMinAggregateOutputType | null
    _max: DiscoveryCampaignMaxAggregateOutputType | null
  }

  type GetDiscoveryCampaignGroupByPayload<T extends DiscoveryCampaignGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DiscoveryCampaignGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DiscoveryCampaignGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DiscoveryCampaignGroupByOutputType[P]>
            : GetScalarType<T[P], DiscoveryCampaignGroupByOutputType[P]>
        }
      >
    >


  export type DiscoveryCampaignSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizationId?: boolean
    createdById?: boolean
    name?: boolean
    query?: boolean
    location?: boolean
    niche?: boolean
    maxResults?: boolean
    resultsCount?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    createdBy?: boolean | DiscoveryCampaign$createdByArgs<ExtArgs>
    discoveredListings?: boolean | DiscoveryCampaign$discoveredListingsArgs<ExtArgs>
    _count?: boolean | DiscoveryCampaignCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["discoveryCampaign"]>

  export type DiscoveryCampaignSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizationId?: boolean
    createdById?: boolean
    name?: boolean
    query?: boolean
    location?: boolean
    niche?: boolean
    maxResults?: boolean
    resultsCount?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    createdBy?: boolean | DiscoveryCampaign$createdByArgs<ExtArgs>
  }, ExtArgs["result"]["discoveryCampaign"]>

  export type DiscoveryCampaignSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizationId?: boolean
    createdById?: boolean
    name?: boolean
    query?: boolean
    location?: boolean
    niche?: boolean
    maxResults?: boolean
    resultsCount?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    createdBy?: boolean | DiscoveryCampaign$createdByArgs<ExtArgs>
  }, ExtArgs["result"]["discoveryCampaign"]>

  export type DiscoveryCampaignSelectScalar = {
    id?: boolean
    organizationId?: boolean
    createdById?: boolean
    name?: boolean
    query?: boolean
    location?: boolean
    niche?: boolean
    maxResults?: boolean
    resultsCount?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DiscoveryCampaignOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "organizationId" | "createdById" | "name" | "query" | "location" | "niche" | "maxResults" | "resultsCount" | "errorMessage" | "startedAt" | "completedAt" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["discoveryCampaign"]>
  export type DiscoveryCampaignInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    createdBy?: boolean | DiscoveryCampaign$createdByArgs<ExtArgs>
    discoveredListings?: boolean | DiscoveryCampaign$discoveredListingsArgs<ExtArgs>
    _count?: boolean | DiscoveryCampaignCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DiscoveryCampaignIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    createdBy?: boolean | DiscoveryCampaign$createdByArgs<ExtArgs>
  }
  export type DiscoveryCampaignIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    createdBy?: boolean | DiscoveryCampaign$createdByArgs<ExtArgs>
  }

  export type $DiscoveryCampaignPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DiscoveryCampaign"
    objects: {
      organization: Prisma.$OrganizationPayload<ExtArgs>
      createdBy: Prisma.$UserPayload<ExtArgs> | null
      discoveredListings: Prisma.$DiscoveredListingPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      organizationId: string
      createdById: string | null
      name: string
      query: string
      location: string | null
      niche: string | null
      maxResults: number
      resultsCount: number
      errorMessage: string | null
      startedAt: Date | null
      completedAt: Date | null
      status: $Enums.CampaignStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["discoveryCampaign"]>
    composites: {}
  }

  type DiscoveryCampaignGetPayload<S extends boolean | null | undefined | DiscoveryCampaignDefaultArgs> = $Result.GetResult<Prisma.$DiscoveryCampaignPayload, S>

  type DiscoveryCampaignCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DiscoveryCampaignFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DiscoveryCampaignCountAggregateInputType | true
    }

  export interface DiscoveryCampaignDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DiscoveryCampaign'], meta: { name: 'DiscoveryCampaign' } }
    /**
     * Find zero or one DiscoveryCampaign that matches the filter.
     * @param {DiscoveryCampaignFindUniqueArgs} args - Arguments to find a DiscoveryCampaign
     * @example
     * // Get one DiscoveryCampaign
     * const discoveryCampaign = await prisma.discoveryCampaign.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DiscoveryCampaignFindUniqueArgs>(args: SelectSubset<T, DiscoveryCampaignFindUniqueArgs<ExtArgs>>): Prisma__DiscoveryCampaignClient<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DiscoveryCampaign that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DiscoveryCampaignFindUniqueOrThrowArgs} args - Arguments to find a DiscoveryCampaign
     * @example
     * // Get one DiscoveryCampaign
     * const discoveryCampaign = await prisma.discoveryCampaign.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DiscoveryCampaignFindUniqueOrThrowArgs>(args: SelectSubset<T, DiscoveryCampaignFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DiscoveryCampaignClient<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DiscoveryCampaign that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryCampaignFindFirstArgs} args - Arguments to find a DiscoveryCampaign
     * @example
     * // Get one DiscoveryCampaign
     * const discoveryCampaign = await prisma.discoveryCampaign.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DiscoveryCampaignFindFirstArgs>(args?: SelectSubset<T, DiscoveryCampaignFindFirstArgs<ExtArgs>>): Prisma__DiscoveryCampaignClient<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DiscoveryCampaign that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryCampaignFindFirstOrThrowArgs} args - Arguments to find a DiscoveryCampaign
     * @example
     * // Get one DiscoveryCampaign
     * const discoveryCampaign = await prisma.discoveryCampaign.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DiscoveryCampaignFindFirstOrThrowArgs>(args?: SelectSubset<T, DiscoveryCampaignFindFirstOrThrowArgs<ExtArgs>>): Prisma__DiscoveryCampaignClient<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DiscoveryCampaigns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryCampaignFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DiscoveryCampaigns
     * const discoveryCampaigns = await prisma.discoveryCampaign.findMany()
     * 
     * // Get first 10 DiscoveryCampaigns
     * const discoveryCampaigns = await prisma.discoveryCampaign.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const discoveryCampaignWithIdOnly = await prisma.discoveryCampaign.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DiscoveryCampaignFindManyArgs>(args?: SelectSubset<T, DiscoveryCampaignFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DiscoveryCampaign.
     * @param {DiscoveryCampaignCreateArgs} args - Arguments to create a DiscoveryCampaign.
     * @example
     * // Create one DiscoveryCampaign
     * const DiscoveryCampaign = await prisma.discoveryCampaign.create({
     *   data: {
     *     // ... data to create a DiscoveryCampaign
     *   }
     * })
     * 
     */
    create<T extends DiscoveryCampaignCreateArgs>(args: SelectSubset<T, DiscoveryCampaignCreateArgs<ExtArgs>>): Prisma__DiscoveryCampaignClient<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DiscoveryCampaigns.
     * @param {DiscoveryCampaignCreateManyArgs} args - Arguments to create many DiscoveryCampaigns.
     * @example
     * // Create many DiscoveryCampaigns
     * const discoveryCampaign = await prisma.discoveryCampaign.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DiscoveryCampaignCreateManyArgs>(args?: SelectSubset<T, DiscoveryCampaignCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DiscoveryCampaigns and returns the data saved in the database.
     * @param {DiscoveryCampaignCreateManyAndReturnArgs} args - Arguments to create many DiscoveryCampaigns.
     * @example
     * // Create many DiscoveryCampaigns
     * const discoveryCampaign = await prisma.discoveryCampaign.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DiscoveryCampaigns and only return the `id`
     * const discoveryCampaignWithIdOnly = await prisma.discoveryCampaign.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DiscoveryCampaignCreateManyAndReturnArgs>(args?: SelectSubset<T, DiscoveryCampaignCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DiscoveryCampaign.
     * @param {DiscoveryCampaignDeleteArgs} args - Arguments to delete one DiscoveryCampaign.
     * @example
     * // Delete one DiscoveryCampaign
     * const DiscoveryCampaign = await prisma.discoveryCampaign.delete({
     *   where: {
     *     // ... filter to delete one DiscoveryCampaign
     *   }
     * })
     * 
     */
    delete<T extends DiscoveryCampaignDeleteArgs>(args: SelectSubset<T, DiscoveryCampaignDeleteArgs<ExtArgs>>): Prisma__DiscoveryCampaignClient<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DiscoveryCampaign.
     * @param {DiscoveryCampaignUpdateArgs} args - Arguments to update one DiscoveryCampaign.
     * @example
     * // Update one DiscoveryCampaign
     * const discoveryCampaign = await prisma.discoveryCampaign.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DiscoveryCampaignUpdateArgs>(args: SelectSubset<T, DiscoveryCampaignUpdateArgs<ExtArgs>>): Prisma__DiscoveryCampaignClient<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DiscoveryCampaigns.
     * @param {DiscoveryCampaignDeleteManyArgs} args - Arguments to filter DiscoveryCampaigns to delete.
     * @example
     * // Delete a few DiscoveryCampaigns
     * const { count } = await prisma.discoveryCampaign.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DiscoveryCampaignDeleteManyArgs>(args?: SelectSubset<T, DiscoveryCampaignDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DiscoveryCampaigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryCampaignUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DiscoveryCampaigns
     * const discoveryCampaign = await prisma.discoveryCampaign.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DiscoveryCampaignUpdateManyArgs>(args: SelectSubset<T, DiscoveryCampaignUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DiscoveryCampaigns and returns the data updated in the database.
     * @param {DiscoveryCampaignUpdateManyAndReturnArgs} args - Arguments to update many DiscoveryCampaigns.
     * @example
     * // Update many DiscoveryCampaigns
     * const discoveryCampaign = await prisma.discoveryCampaign.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DiscoveryCampaigns and only return the `id`
     * const discoveryCampaignWithIdOnly = await prisma.discoveryCampaign.updateManyAndReturn({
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
    updateManyAndReturn<T extends DiscoveryCampaignUpdateManyAndReturnArgs>(args: SelectSubset<T, DiscoveryCampaignUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DiscoveryCampaign.
     * @param {DiscoveryCampaignUpsertArgs} args - Arguments to update or create a DiscoveryCampaign.
     * @example
     * // Update or create a DiscoveryCampaign
     * const discoveryCampaign = await prisma.discoveryCampaign.upsert({
     *   create: {
     *     // ... data to create a DiscoveryCampaign
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DiscoveryCampaign we want to update
     *   }
     * })
     */
    upsert<T extends DiscoveryCampaignUpsertArgs>(args: SelectSubset<T, DiscoveryCampaignUpsertArgs<ExtArgs>>): Prisma__DiscoveryCampaignClient<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DiscoveryCampaigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryCampaignCountArgs} args - Arguments to filter DiscoveryCampaigns to count.
     * @example
     * // Count the number of DiscoveryCampaigns
     * const count = await prisma.discoveryCampaign.count({
     *   where: {
     *     // ... the filter for the DiscoveryCampaigns we want to count
     *   }
     * })
    **/
    count<T extends DiscoveryCampaignCountArgs>(
      args?: Subset<T, DiscoveryCampaignCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DiscoveryCampaignCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DiscoveryCampaign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryCampaignAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DiscoveryCampaignAggregateArgs>(args: Subset<T, DiscoveryCampaignAggregateArgs>): Prisma.PrismaPromise<GetDiscoveryCampaignAggregateType<T>>

    /**
     * Group by DiscoveryCampaign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryCampaignGroupByArgs} args - Group by arguments.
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
      T extends DiscoveryCampaignGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DiscoveryCampaignGroupByArgs['orderBy'] }
        : { orderBy?: DiscoveryCampaignGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DiscoveryCampaignGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDiscoveryCampaignGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DiscoveryCampaign model
   */
  readonly fields: DiscoveryCampaignFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DiscoveryCampaign.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DiscoveryCampaignClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    organization<T extends OrganizationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrganizationDefaultArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    createdBy<T extends DiscoveryCampaign$createdByArgs<ExtArgs> = {}>(args?: Subset<T, DiscoveryCampaign$createdByArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    discoveredListings<T extends DiscoveryCampaign$discoveredListingsArgs<ExtArgs> = {}>(args?: Subset<T, DiscoveryCampaign$discoveredListingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the DiscoveryCampaign model
   */
  interface DiscoveryCampaignFieldRefs {
    readonly id: FieldRef<"DiscoveryCampaign", 'String'>
    readonly organizationId: FieldRef<"DiscoveryCampaign", 'String'>
    readonly createdById: FieldRef<"DiscoveryCampaign", 'String'>
    readonly name: FieldRef<"DiscoveryCampaign", 'String'>
    readonly query: FieldRef<"DiscoveryCampaign", 'String'>
    readonly location: FieldRef<"DiscoveryCampaign", 'String'>
    readonly niche: FieldRef<"DiscoveryCampaign", 'String'>
    readonly maxResults: FieldRef<"DiscoveryCampaign", 'Int'>
    readonly resultsCount: FieldRef<"DiscoveryCampaign", 'Int'>
    readonly errorMessage: FieldRef<"DiscoveryCampaign", 'String'>
    readonly startedAt: FieldRef<"DiscoveryCampaign", 'DateTime'>
    readonly completedAt: FieldRef<"DiscoveryCampaign", 'DateTime'>
    readonly status: FieldRef<"DiscoveryCampaign", 'CampaignStatus'>
    readonly createdAt: FieldRef<"DiscoveryCampaign", 'DateTime'>
    readonly updatedAt: FieldRef<"DiscoveryCampaign", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DiscoveryCampaign findUnique
   */
  export type DiscoveryCampaignFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
    /**
     * Filter, which DiscoveryCampaign to fetch.
     */
    where: DiscoveryCampaignWhereUniqueInput
  }

  /**
   * DiscoveryCampaign findUniqueOrThrow
   */
  export type DiscoveryCampaignFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
    /**
     * Filter, which DiscoveryCampaign to fetch.
     */
    where: DiscoveryCampaignWhereUniqueInput
  }

  /**
   * DiscoveryCampaign findFirst
   */
  export type DiscoveryCampaignFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
    /**
     * Filter, which DiscoveryCampaign to fetch.
     */
    where?: DiscoveryCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveryCampaigns to fetch.
     */
    orderBy?: DiscoveryCampaignOrderByWithRelationInput | DiscoveryCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DiscoveryCampaigns.
     */
    cursor?: DiscoveryCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveryCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveryCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DiscoveryCampaigns.
     */
    distinct?: DiscoveryCampaignScalarFieldEnum | DiscoveryCampaignScalarFieldEnum[]
  }

  /**
   * DiscoveryCampaign findFirstOrThrow
   */
  export type DiscoveryCampaignFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
    /**
     * Filter, which DiscoveryCampaign to fetch.
     */
    where?: DiscoveryCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveryCampaigns to fetch.
     */
    orderBy?: DiscoveryCampaignOrderByWithRelationInput | DiscoveryCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DiscoveryCampaigns.
     */
    cursor?: DiscoveryCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveryCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveryCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DiscoveryCampaigns.
     */
    distinct?: DiscoveryCampaignScalarFieldEnum | DiscoveryCampaignScalarFieldEnum[]
  }

  /**
   * DiscoveryCampaign findMany
   */
  export type DiscoveryCampaignFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
    /**
     * Filter, which DiscoveryCampaigns to fetch.
     */
    where?: DiscoveryCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveryCampaigns to fetch.
     */
    orderBy?: DiscoveryCampaignOrderByWithRelationInput | DiscoveryCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DiscoveryCampaigns.
     */
    cursor?: DiscoveryCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveryCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveryCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DiscoveryCampaigns.
     */
    distinct?: DiscoveryCampaignScalarFieldEnum | DiscoveryCampaignScalarFieldEnum[]
  }

  /**
   * DiscoveryCampaign create
   */
  export type DiscoveryCampaignCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
    /**
     * The data needed to create a DiscoveryCampaign.
     */
    data: XOR<DiscoveryCampaignCreateInput, DiscoveryCampaignUncheckedCreateInput>
  }

  /**
   * DiscoveryCampaign createMany
   */
  export type DiscoveryCampaignCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DiscoveryCampaigns.
     */
    data: DiscoveryCampaignCreateManyInput | DiscoveryCampaignCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DiscoveryCampaign createManyAndReturn
   */
  export type DiscoveryCampaignCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * The data used to create many DiscoveryCampaigns.
     */
    data: DiscoveryCampaignCreateManyInput | DiscoveryCampaignCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DiscoveryCampaign update
   */
  export type DiscoveryCampaignUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
    /**
     * The data needed to update a DiscoveryCampaign.
     */
    data: XOR<DiscoveryCampaignUpdateInput, DiscoveryCampaignUncheckedUpdateInput>
    /**
     * Choose, which DiscoveryCampaign to update.
     */
    where: DiscoveryCampaignWhereUniqueInput
  }

  /**
   * DiscoveryCampaign updateMany
   */
  export type DiscoveryCampaignUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DiscoveryCampaigns.
     */
    data: XOR<DiscoveryCampaignUpdateManyMutationInput, DiscoveryCampaignUncheckedUpdateManyInput>
    /**
     * Filter which DiscoveryCampaigns to update
     */
    where?: DiscoveryCampaignWhereInput
    /**
     * Limit how many DiscoveryCampaigns to update.
     */
    limit?: number
  }

  /**
   * DiscoveryCampaign updateManyAndReturn
   */
  export type DiscoveryCampaignUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * The data used to update DiscoveryCampaigns.
     */
    data: XOR<DiscoveryCampaignUpdateManyMutationInput, DiscoveryCampaignUncheckedUpdateManyInput>
    /**
     * Filter which DiscoveryCampaigns to update
     */
    where?: DiscoveryCampaignWhereInput
    /**
     * Limit how many DiscoveryCampaigns to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DiscoveryCampaign upsert
   */
  export type DiscoveryCampaignUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
    /**
     * The filter to search for the DiscoveryCampaign to update in case it exists.
     */
    where: DiscoveryCampaignWhereUniqueInput
    /**
     * In case the DiscoveryCampaign found by the `where` argument doesn't exist, create a new DiscoveryCampaign with this data.
     */
    create: XOR<DiscoveryCampaignCreateInput, DiscoveryCampaignUncheckedCreateInput>
    /**
     * In case the DiscoveryCampaign was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DiscoveryCampaignUpdateInput, DiscoveryCampaignUncheckedUpdateInput>
  }

  /**
   * DiscoveryCampaign delete
   */
  export type DiscoveryCampaignDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
    /**
     * Filter which DiscoveryCampaign to delete.
     */
    where: DiscoveryCampaignWhereUniqueInput
  }

  /**
   * DiscoveryCampaign deleteMany
   */
  export type DiscoveryCampaignDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DiscoveryCampaigns to delete
     */
    where?: DiscoveryCampaignWhereInput
    /**
     * Limit how many DiscoveryCampaigns to delete.
     */
    limit?: number
  }

  /**
   * DiscoveryCampaign.createdBy
   */
  export type DiscoveryCampaign$createdByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * DiscoveryCampaign.discoveredListings
   */
  export type DiscoveryCampaign$discoveredListingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
    where?: DiscoveredListingWhereInput
    orderBy?: DiscoveredListingOrderByWithRelationInput | DiscoveredListingOrderByWithRelationInput[]
    cursor?: DiscoveredListingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DiscoveredListingScalarFieldEnum | DiscoveredListingScalarFieldEnum[]
  }

  /**
   * DiscoveryCampaign without action
   */
  export type DiscoveryCampaignDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryCampaign
     */
    select?: DiscoveryCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryCampaign
     */
    omit?: DiscoveryCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveryCampaignInclude<ExtArgs> | null
  }


  /**
   * Model DiscoveredListing
   */

  export type AggregateDiscoveredListing = {
    _count: DiscoveredListingCountAggregateOutputType | null
    _avg: DiscoveredListingAvgAggregateOutputType | null
    _sum: DiscoveredListingSumAggregateOutputType | null
    _min: DiscoveredListingMinAggregateOutputType | null
    _max: DiscoveredListingMaxAggregateOutputType | null
  }

  export type DiscoveredListingAvgAggregateOutputType = {
    rating: number | null
    reviewCount: number | null
  }

  export type DiscoveredListingSumAggregateOutputType = {
    rating: number | null
    reviewCount: number | null
  }

  export type DiscoveredListingMinAggregateOutputType = {
    id: string | null
    organizationId: string | null
    campaignId: string | null
    businessName: string | null
    websiteUrl: string | null
    normalizedDomain: string | null
    sourceType: $Enums.DiscoverySourceType | null
    sourceName: string | null
    directoryUrl: string | null
    email: string | null
    phone: string | null
    address: string | null
    rating: number | null
    reviewCount: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DiscoveredListingMaxAggregateOutputType = {
    id: string | null
    organizationId: string | null
    campaignId: string | null
    businessName: string | null
    websiteUrl: string | null
    normalizedDomain: string | null
    sourceType: $Enums.DiscoverySourceType | null
    sourceName: string | null
    directoryUrl: string | null
    email: string | null
    phone: string | null
    address: string | null
    rating: number | null
    reviewCount: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DiscoveredListingCountAggregateOutputType = {
    id: number
    organizationId: number
    campaignId: number
    businessName: number
    websiteUrl: number
    normalizedDomain: number
    sourceType: number
    sourceName: number
    directoryUrl: number
    email: number
    phone: number
    address: number
    rating: number
    reviewCount: number
    rawPayload: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DiscoveredListingAvgAggregateInputType = {
    rating?: true
    reviewCount?: true
  }

  export type DiscoveredListingSumAggregateInputType = {
    rating?: true
    reviewCount?: true
  }

  export type DiscoveredListingMinAggregateInputType = {
    id?: true
    organizationId?: true
    campaignId?: true
    businessName?: true
    websiteUrl?: true
    normalizedDomain?: true
    sourceType?: true
    sourceName?: true
    directoryUrl?: true
    email?: true
    phone?: true
    address?: true
    rating?: true
    reviewCount?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DiscoveredListingMaxAggregateInputType = {
    id?: true
    organizationId?: true
    campaignId?: true
    businessName?: true
    websiteUrl?: true
    normalizedDomain?: true
    sourceType?: true
    sourceName?: true
    directoryUrl?: true
    email?: true
    phone?: true
    address?: true
    rating?: true
    reviewCount?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DiscoveredListingCountAggregateInputType = {
    id?: true
    organizationId?: true
    campaignId?: true
    businessName?: true
    websiteUrl?: true
    normalizedDomain?: true
    sourceType?: true
    sourceName?: true
    directoryUrl?: true
    email?: true
    phone?: true
    address?: true
    rating?: true
    reviewCount?: true
    rawPayload?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DiscoveredListingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DiscoveredListing to aggregate.
     */
    where?: DiscoveredListingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveredListings to fetch.
     */
    orderBy?: DiscoveredListingOrderByWithRelationInput | DiscoveredListingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DiscoveredListingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveredListings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveredListings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DiscoveredListings
    **/
    _count?: true | DiscoveredListingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DiscoveredListingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DiscoveredListingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DiscoveredListingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DiscoveredListingMaxAggregateInputType
  }

  export type GetDiscoveredListingAggregateType<T extends DiscoveredListingAggregateArgs> = {
        [P in keyof T & keyof AggregateDiscoveredListing]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDiscoveredListing[P]>
      : GetScalarType<T[P], AggregateDiscoveredListing[P]>
  }




  export type DiscoveredListingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DiscoveredListingWhereInput
    orderBy?: DiscoveredListingOrderByWithAggregationInput | DiscoveredListingOrderByWithAggregationInput[]
    by: DiscoveredListingScalarFieldEnum[] | DiscoveredListingScalarFieldEnum
    having?: DiscoveredListingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DiscoveredListingCountAggregateInputType | true
    _avg?: DiscoveredListingAvgAggregateInputType
    _sum?: DiscoveredListingSumAggregateInputType
    _min?: DiscoveredListingMinAggregateInputType
    _max?: DiscoveredListingMaxAggregateInputType
  }

  export type DiscoveredListingGroupByOutputType = {
    id: string
    organizationId: string
    campaignId: string
    businessName: string
    websiteUrl: string | null
    normalizedDomain: string | null
    sourceType: $Enums.DiscoverySourceType
    sourceName: string | null
    directoryUrl: string | null
    email: string | null
    phone: string | null
    address: string | null
    rating: number | null
    reviewCount: number | null
    rawPayload: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: DiscoveredListingCountAggregateOutputType | null
    _avg: DiscoveredListingAvgAggregateOutputType | null
    _sum: DiscoveredListingSumAggregateOutputType | null
    _min: DiscoveredListingMinAggregateOutputType | null
    _max: DiscoveredListingMaxAggregateOutputType | null
  }

  type GetDiscoveredListingGroupByPayload<T extends DiscoveredListingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DiscoveredListingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DiscoveredListingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DiscoveredListingGroupByOutputType[P]>
            : GetScalarType<T[P], DiscoveredListingGroupByOutputType[P]>
        }
      >
    >


  export type DiscoveredListingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizationId?: boolean
    campaignId?: boolean
    businessName?: boolean
    websiteUrl?: boolean
    normalizedDomain?: boolean
    sourceType?: boolean
    sourceName?: boolean
    directoryUrl?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    rating?: boolean
    reviewCount?: boolean
    rawPayload?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    campaign?: boolean | DiscoveryCampaignDefaultArgs<ExtArgs>
    outreachDrafts?: boolean | DiscoveredListing$outreachDraftsArgs<ExtArgs>
    _count?: boolean | DiscoveredListingCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["discoveredListing"]>

  export type DiscoveredListingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizationId?: boolean
    campaignId?: boolean
    businessName?: boolean
    websiteUrl?: boolean
    normalizedDomain?: boolean
    sourceType?: boolean
    sourceName?: boolean
    directoryUrl?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    rating?: boolean
    reviewCount?: boolean
    rawPayload?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    campaign?: boolean | DiscoveryCampaignDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["discoveredListing"]>

  export type DiscoveredListingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizationId?: boolean
    campaignId?: boolean
    businessName?: boolean
    websiteUrl?: boolean
    normalizedDomain?: boolean
    sourceType?: boolean
    sourceName?: boolean
    directoryUrl?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    rating?: boolean
    reviewCount?: boolean
    rawPayload?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    campaign?: boolean | DiscoveryCampaignDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["discoveredListing"]>

  export type DiscoveredListingSelectScalar = {
    id?: boolean
    organizationId?: boolean
    campaignId?: boolean
    businessName?: boolean
    websiteUrl?: boolean
    normalizedDomain?: boolean
    sourceType?: boolean
    sourceName?: boolean
    directoryUrl?: boolean
    email?: boolean
    phone?: boolean
    address?: boolean
    rating?: boolean
    reviewCount?: boolean
    rawPayload?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DiscoveredListingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "organizationId" | "campaignId" | "businessName" | "websiteUrl" | "normalizedDomain" | "sourceType" | "sourceName" | "directoryUrl" | "email" | "phone" | "address" | "rating" | "reviewCount" | "rawPayload" | "createdAt" | "updatedAt", ExtArgs["result"]["discoveredListing"]>
  export type DiscoveredListingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    campaign?: boolean | DiscoveryCampaignDefaultArgs<ExtArgs>
    outreachDrafts?: boolean | DiscoveredListing$outreachDraftsArgs<ExtArgs>
    _count?: boolean | DiscoveredListingCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DiscoveredListingIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    campaign?: boolean | DiscoveryCampaignDefaultArgs<ExtArgs>
  }
  export type DiscoveredListingIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | OrganizationDefaultArgs<ExtArgs>
    campaign?: boolean | DiscoveryCampaignDefaultArgs<ExtArgs>
  }

  export type $DiscoveredListingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DiscoveredListing"
    objects: {
      organization: Prisma.$OrganizationPayload<ExtArgs>
      campaign: Prisma.$DiscoveryCampaignPayload<ExtArgs>
      outreachDrafts: Prisma.$OutreachDraftPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      organizationId: string
      campaignId: string
      businessName: string
      websiteUrl: string | null
      normalizedDomain: string | null
      sourceType: $Enums.DiscoverySourceType
      sourceName: string | null
      directoryUrl: string | null
      email: string | null
      phone: string | null
      address: string | null
      rating: number | null
      reviewCount: number | null
      rawPayload: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["discoveredListing"]>
    composites: {}
  }

  type DiscoveredListingGetPayload<S extends boolean | null | undefined | DiscoveredListingDefaultArgs> = $Result.GetResult<Prisma.$DiscoveredListingPayload, S>

  type DiscoveredListingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DiscoveredListingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DiscoveredListingCountAggregateInputType | true
    }

  export interface DiscoveredListingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DiscoveredListing'], meta: { name: 'DiscoveredListing' } }
    /**
     * Find zero or one DiscoveredListing that matches the filter.
     * @param {DiscoveredListingFindUniqueArgs} args - Arguments to find a DiscoveredListing
     * @example
     * // Get one DiscoveredListing
     * const discoveredListing = await prisma.discoveredListing.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DiscoveredListingFindUniqueArgs>(args: SelectSubset<T, DiscoveredListingFindUniqueArgs<ExtArgs>>): Prisma__DiscoveredListingClient<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DiscoveredListing that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DiscoveredListingFindUniqueOrThrowArgs} args - Arguments to find a DiscoveredListing
     * @example
     * // Get one DiscoveredListing
     * const discoveredListing = await prisma.discoveredListing.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DiscoveredListingFindUniqueOrThrowArgs>(args: SelectSubset<T, DiscoveredListingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DiscoveredListingClient<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DiscoveredListing that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveredListingFindFirstArgs} args - Arguments to find a DiscoveredListing
     * @example
     * // Get one DiscoveredListing
     * const discoveredListing = await prisma.discoveredListing.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DiscoveredListingFindFirstArgs>(args?: SelectSubset<T, DiscoveredListingFindFirstArgs<ExtArgs>>): Prisma__DiscoveredListingClient<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DiscoveredListing that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveredListingFindFirstOrThrowArgs} args - Arguments to find a DiscoveredListing
     * @example
     * // Get one DiscoveredListing
     * const discoveredListing = await prisma.discoveredListing.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DiscoveredListingFindFirstOrThrowArgs>(args?: SelectSubset<T, DiscoveredListingFindFirstOrThrowArgs<ExtArgs>>): Prisma__DiscoveredListingClient<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DiscoveredListings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveredListingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DiscoveredListings
     * const discoveredListings = await prisma.discoveredListing.findMany()
     * 
     * // Get first 10 DiscoveredListings
     * const discoveredListings = await prisma.discoveredListing.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const discoveredListingWithIdOnly = await prisma.discoveredListing.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DiscoveredListingFindManyArgs>(args?: SelectSubset<T, DiscoveredListingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DiscoveredListing.
     * @param {DiscoveredListingCreateArgs} args - Arguments to create a DiscoveredListing.
     * @example
     * // Create one DiscoveredListing
     * const DiscoveredListing = await prisma.discoveredListing.create({
     *   data: {
     *     // ... data to create a DiscoveredListing
     *   }
     * })
     * 
     */
    create<T extends DiscoveredListingCreateArgs>(args: SelectSubset<T, DiscoveredListingCreateArgs<ExtArgs>>): Prisma__DiscoveredListingClient<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DiscoveredListings.
     * @param {DiscoveredListingCreateManyArgs} args - Arguments to create many DiscoveredListings.
     * @example
     * // Create many DiscoveredListings
     * const discoveredListing = await prisma.discoveredListing.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DiscoveredListingCreateManyArgs>(args?: SelectSubset<T, DiscoveredListingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DiscoveredListings and returns the data saved in the database.
     * @param {DiscoveredListingCreateManyAndReturnArgs} args - Arguments to create many DiscoveredListings.
     * @example
     * // Create many DiscoveredListings
     * const discoveredListing = await prisma.discoveredListing.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DiscoveredListings and only return the `id`
     * const discoveredListingWithIdOnly = await prisma.discoveredListing.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DiscoveredListingCreateManyAndReturnArgs>(args?: SelectSubset<T, DiscoveredListingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DiscoveredListing.
     * @param {DiscoveredListingDeleteArgs} args - Arguments to delete one DiscoveredListing.
     * @example
     * // Delete one DiscoveredListing
     * const DiscoveredListing = await prisma.discoveredListing.delete({
     *   where: {
     *     // ... filter to delete one DiscoveredListing
     *   }
     * })
     * 
     */
    delete<T extends DiscoveredListingDeleteArgs>(args: SelectSubset<T, DiscoveredListingDeleteArgs<ExtArgs>>): Prisma__DiscoveredListingClient<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DiscoveredListing.
     * @param {DiscoveredListingUpdateArgs} args - Arguments to update one DiscoveredListing.
     * @example
     * // Update one DiscoveredListing
     * const discoveredListing = await prisma.discoveredListing.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DiscoveredListingUpdateArgs>(args: SelectSubset<T, DiscoveredListingUpdateArgs<ExtArgs>>): Prisma__DiscoveredListingClient<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DiscoveredListings.
     * @param {DiscoveredListingDeleteManyArgs} args - Arguments to filter DiscoveredListings to delete.
     * @example
     * // Delete a few DiscoveredListings
     * const { count } = await prisma.discoveredListing.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DiscoveredListingDeleteManyArgs>(args?: SelectSubset<T, DiscoveredListingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DiscoveredListings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveredListingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DiscoveredListings
     * const discoveredListing = await prisma.discoveredListing.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DiscoveredListingUpdateManyArgs>(args: SelectSubset<T, DiscoveredListingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DiscoveredListings and returns the data updated in the database.
     * @param {DiscoveredListingUpdateManyAndReturnArgs} args - Arguments to update many DiscoveredListings.
     * @example
     * // Update many DiscoveredListings
     * const discoveredListing = await prisma.discoveredListing.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DiscoveredListings and only return the `id`
     * const discoveredListingWithIdOnly = await prisma.discoveredListing.updateManyAndReturn({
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
    updateManyAndReturn<T extends DiscoveredListingUpdateManyAndReturnArgs>(args: SelectSubset<T, DiscoveredListingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DiscoveredListing.
     * @param {DiscoveredListingUpsertArgs} args - Arguments to update or create a DiscoveredListing.
     * @example
     * // Update or create a DiscoveredListing
     * const discoveredListing = await prisma.discoveredListing.upsert({
     *   create: {
     *     // ... data to create a DiscoveredListing
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DiscoveredListing we want to update
     *   }
     * })
     */
    upsert<T extends DiscoveredListingUpsertArgs>(args: SelectSubset<T, DiscoveredListingUpsertArgs<ExtArgs>>): Prisma__DiscoveredListingClient<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DiscoveredListings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveredListingCountArgs} args - Arguments to filter DiscoveredListings to count.
     * @example
     * // Count the number of DiscoveredListings
     * const count = await prisma.discoveredListing.count({
     *   where: {
     *     // ... the filter for the DiscoveredListings we want to count
     *   }
     * })
    **/
    count<T extends DiscoveredListingCountArgs>(
      args?: Subset<T, DiscoveredListingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DiscoveredListingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DiscoveredListing.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveredListingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DiscoveredListingAggregateArgs>(args: Subset<T, DiscoveredListingAggregateArgs>): Prisma.PrismaPromise<GetDiscoveredListingAggregateType<T>>

    /**
     * Group by DiscoveredListing.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveredListingGroupByArgs} args - Group by arguments.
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
      T extends DiscoveredListingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DiscoveredListingGroupByArgs['orderBy'] }
        : { orderBy?: DiscoveredListingGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DiscoveredListingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDiscoveredListingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DiscoveredListing model
   */
  readonly fields: DiscoveredListingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DiscoveredListing.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DiscoveredListingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    organization<T extends OrganizationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrganizationDefaultArgs<ExtArgs>>): Prisma__OrganizationClient<$Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    campaign<T extends DiscoveryCampaignDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DiscoveryCampaignDefaultArgs<ExtArgs>>): Prisma__DiscoveryCampaignClient<$Result.GetResult<Prisma.$DiscoveryCampaignPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    outreachDrafts<T extends DiscoveredListing$outreachDraftsArgs<ExtArgs> = {}>(args?: Subset<T, DiscoveredListing$outreachDraftsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the DiscoveredListing model
   */
  interface DiscoveredListingFieldRefs {
    readonly id: FieldRef<"DiscoveredListing", 'String'>
    readonly organizationId: FieldRef<"DiscoveredListing", 'String'>
    readonly campaignId: FieldRef<"DiscoveredListing", 'String'>
    readonly businessName: FieldRef<"DiscoveredListing", 'String'>
    readonly websiteUrl: FieldRef<"DiscoveredListing", 'String'>
    readonly normalizedDomain: FieldRef<"DiscoveredListing", 'String'>
    readonly sourceType: FieldRef<"DiscoveredListing", 'DiscoverySourceType'>
    readonly sourceName: FieldRef<"DiscoveredListing", 'String'>
    readonly directoryUrl: FieldRef<"DiscoveredListing", 'String'>
    readonly email: FieldRef<"DiscoveredListing", 'String'>
    readonly phone: FieldRef<"DiscoveredListing", 'String'>
    readonly address: FieldRef<"DiscoveredListing", 'String'>
    readonly rating: FieldRef<"DiscoveredListing", 'Float'>
    readonly reviewCount: FieldRef<"DiscoveredListing", 'Int'>
    readonly rawPayload: FieldRef<"DiscoveredListing", 'Json'>
    readonly createdAt: FieldRef<"DiscoveredListing", 'DateTime'>
    readonly updatedAt: FieldRef<"DiscoveredListing", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DiscoveredListing findUnique
   */
  export type DiscoveredListingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
    /**
     * Filter, which DiscoveredListing to fetch.
     */
    where: DiscoveredListingWhereUniqueInput
  }

  /**
   * DiscoveredListing findUniqueOrThrow
   */
  export type DiscoveredListingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
    /**
     * Filter, which DiscoveredListing to fetch.
     */
    where: DiscoveredListingWhereUniqueInput
  }

  /**
   * DiscoveredListing findFirst
   */
  export type DiscoveredListingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
    /**
     * Filter, which DiscoveredListing to fetch.
     */
    where?: DiscoveredListingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveredListings to fetch.
     */
    orderBy?: DiscoveredListingOrderByWithRelationInput | DiscoveredListingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DiscoveredListings.
     */
    cursor?: DiscoveredListingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveredListings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveredListings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DiscoveredListings.
     */
    distinct?: DiscoveredListingScalarFieldEnum | DiscoveredListingScalarFieldEnum[]
  }

  /**
   * DiscoveredListing findFirstOrThrow
   */
  export type DiscoveredListingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
    /**
     * Filter, which DiscoveredListing to fetch.
     */
    where?: DiscoveredListingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveredListings to fetch.
     */
    orderBy?: DiscoveredListingOrderByWithRelationInput | DiscoveredListingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DiscoveredListings.
     */
    cursor?: DiscoveredListingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveredListings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveredListings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DiscoveredListings.
     */
    distinct?: DiscoveredListingScalarFieldEnum | DiscoveredListingScalarFieldEnum[]
  }

  /**
   * DiscoveredListing findMany
   */
  export type DiscoveredListingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
    /**
     * Filter, which DiscoveredListings to fetch.
     */
    where?: DiscoveredListingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveredListings to fetch.
     */
    orderBy?: DiscoveredListingOrderByWithRelationInput | DiscoveredListingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DiscoveredListings.
     */
    cursor?: DiscoveredListingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveredListings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveredListings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DiscoveredListings.
     */
    distinct?: DiscoveredListingScalarFieldEnum | DiscoveredListingScalarFieldEnum[]
  }

  /**
   * DiscoveredListing create
   */
  export type DiscoveredListingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
    /**
     * The data needed to create a DiscoveredListing.
     */
    data: XOR<DiscoveredListingCreateInput, DiscoveredListingUncheckedCreateInput>
  }

  /**
   * DiscoveredListing createMany
   */
  export type DiscoveredListingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DiscoveredListings.
     */
    data: DiscoveredListingCreateManyInput | DiscoveredListingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DiscoveredListing createManyAndReturn
   */
  export type DiscoveredListingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * The data used to create many DiscoveredListings.
     */
    data: DiscoveredListingCreateManyInput | DiscoveredListingCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DiscoveredListing update
   */
  export type DiscoveredListingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
    /**
     * The data needed to update a DiscoveredListing.
     */
    data: XOR<DiscoveredListingUpdateInput, DiscoveredListingUncheckedUpdateInput>
    /**
     * Choose, which DiscoveredListing to update.
     */
    where: DiscoveredListingWhereUniqueInput
  }

  /**
   * DiscoveredListing updateMany
   */
  export type DiscoveredListingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DiscoveredListings.
     */
    data: XOR<DiscoveredListingUpdateManyMutationInput, DiscoveredListingUncheckedUpdateManyInput>
    /**
     * Filter which DiscoveredListings to update
     */
    where?: DiscoveredListingWhereInput
    /**
     * Limit how many DiscoveredListings to update.
     */
    limit?: number
  }

  /**
   * DiscoveredListing updateManyAndReturn
   */
  export type DiscoveredListingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * The data used to update DiscoveredListings.
     */
    data: XOR<DiscoveredListingUpdateManyMutationInput, DiscoveredListingUncheckedUpdateManyInput>
    /**
     * Filter which DiscoveredListings to update
     */
    where?: DiscoveredListingWhereInput
    /**
     * Limit how many DiscoveredListings to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DiscoveredListing upsert
   */
  export type DiscoveredListingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
    /**
     * The filter to search for the DiscoveredListing to update in case it exists.
     */
    where: DiscoveredListingWhereUniqueInput
    /**
     * In case the DiscoveredListing found by the `where` argument doesn't exist, create a new DiscoveredListing with this data.
     */
    create: XOR<DiscoveredListingCreateInput, DiscoveredListingUncheckedCreateInput>
    /**
     * In case the DiscoveredListing was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DiscoveredListingUpdateInput, DiscoveredListingUncheckedUpdateInput>
  }

  /**
   * DiscoveredListing delete
   */
  export type DiscoveredListingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
    /**
     * Filter which DiscoveredListing to delete.
     */
    where: DiscoveredListingWhereUniqueInput
  }

  /**
   * DiscoveredListing deleteMany
   */
  export type DiscoveredListingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DiscoveredListings to delete
     */
    where?: DiscoveredListingWhereInput
    /**
     * Limit how many DiscoveredListings to delete.
     */
    limit?: number
  }

  /**
   * DiscoveredListing.outreachDrafts
   */
  export type DiscoveredListing$outreachDraftsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
    where?: OutreachDraftWhereInput
    orderBy?: OutreachDraftOrderByWithRelationInput | OutreachDraftOrderByWithRelationInput[]
    cursor?: OutreachDraftWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OutreachDraftScalarFieldEnum | OutreachDraftScalarFieldEnum[]
  }

  /**
   * DiscoveredListing without action
   */
  export type DiscoveredListingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveredListing
     */
    select?: DiscoveredListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveredListing
     */
    omit?: DiscoveredListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DiscoveredListingInclude<ExtArgs> | null
  }


  /**
   * Model UserEmailConfiguration
   */

  export type AggregateUserEmailConfiguration = {
    _count: UserEmailConfigurationCountAggregateOutputType | null
    _avg: UserEmailConfigurationAvgAggregateOutputType | null
    _sum: UserEmailConfigurationSumAggregateOutputType | null
    _min: UserEmailConfigurationMinAggregateOutputType | null
    _max: UserEmailConfigurationMaxAggregateOutputType | null
  }

  export type UserEmailConfigurationAvgAggregateOutputType = {
    port: number | null
    dailySendLimit: number | null
    imapPort: number | null
  }

  export type UserEmailConfigurationSumAggregateOutputType = {
    port: number | null
    dailySendLimit: number | null
    imapPort: number | null
  }

  export type UserEmailConfigurationMinAggregateOutputType = {
    id: string | null
    userId: string | null
    fromName: string | null
    fromEmail: string | null
    replyToEmail: string | null
    host: string | null
    port: number | null
    secure: boolean | null
    username: string | null
    encryptedSecret: string | null
    isVerified: boolean | null
    lastVerifiedAt: Date | null
    dailySendLimit: number | null
    imapHost: string | null
    imapPort: number | null
    imapSecure: boolean | null
    lastReplySyncAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserEmailConfigurationMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    fromName: string | null
    fromEmail: string | null
    replyToEmail: string | null
    host: string | null
    port: number | null
    secure: boolean | null
    username: string | null
    encryptedSecret: string | null
    isVerified: boolean | null
    lastVerifiedAt: Date | null
    dailySendLimit: number | null
    imapHost: string | null
    imapPort: number | null
    imapSecure: boolean | null
    lastReplySyncAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserEmailConfigurationCountAggregateOutputType = {
    id: number
    userId: number
    fromName: number
    fromEmail: number
    replyToEmail: number
    host: number
    port: number
    secure: number
    username: number
    encryptedSecret: number
    isVerified: number
    lastVerifiedAt: number
    dailySendLimit: number
    imapHost: number
    imapPort: number
    imapSecure: number
    lastReplySyncAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserEmailConfigurationAvgAggregateInputType = {
    port?: true
    dailySendLimit?: true
    imapPort?: true
  }

  export type UserEmailConfigurationSumAggregateInputType = {
    port?: true
    dailySendLimit?: true
    imapPort?: true
  }

  export type UserEmailConfigurationMinAggregateInputType = {
    id?: true
    userId?: true
    fromName?: true
    fromEmail?: true
    replyToEmail?: true
    host?: true
    port?: true
    secure?: true
    username?: true
    encryptedSecret?: true
    isVerified?: true
    lastVerifiedAt?: true
    dailySendLimit?: true
    imapHost?: true
    imapPort?: true
    imapSecure?: true
    lastReplySyncAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserEmailConfigurationMaxAggregateInputType = {
    id?: true
    userId?: true
    fromName?: true
    fromEmail?: true
    replyToEmail?: true
    host?: true
    port?: true
    secure?: true
    username?: true
    encryptedSecret?: true
    isVerified?: true
    lastVerifiedAt?: true
    dailySendLimit?: true
    imapHost?: true
    imapPort?: true
    imapSecure?: true
    lastReplySyncAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserEmailConfigurationCountAggregateInputType = {
    id?: true
    userId?: true
    fromName?: true
    fromEmail?: true
    replyToEmail?: true
    host?: true
    port?: true
    secure?: true
    username?: true
    encryptedSecret?: true
    isVerified?: true
    lastVerifiedAt?: true
    dailySendLimit?: true
    imapHost?: true
    imapPort?: true
    imapSecure?: true
    lastReplySyncAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserEmailConfigurationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserEmailConfiguration to aggregate.
     */
    where?: UserEmailConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserEmailConfigurations to fetch.
     */
    orderBy?: UserEmailConfigurationOrderByWithRelationInput | UserEmailConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserEmailConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserEmailConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserEmailConfigurations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UserEmailConfigurations
    **/
    _count?: true | UserEmailConfigurationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserEmailConfigurationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserEmailConfigurationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserEmailConfigurationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserEmailConfigurationMaxAggregateInputType
  }

  export type GetUserEmailConfigurationAggregateType<T extends UserEmailConfigurationAggregateArgs> = {
        [P in keyof T & keyof AggregateUserEmailConfiguration]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUserEmailConfiguration[P]>
      : GetScalarType<T[P], AggregateUserEmailConfiguration[P]>
  }




  export type UserEmailConfigurationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserEmailConfigurationWhereInput
    orderBy?: UserEmailConfigurationOrderByWithAggregationInput | UserEmailConfigurationOrderByWithAggregationInput[]
    by: UserEmailConfigurationScalarFieldEnum[] | UserEmailConfigurationScalarFieldEnum
    having?: UserEmailConfigurationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserEmailConfigurationCountAggregateInputType | true
    _avg?: UserEmailConfigurationAvgAggregateInputType
    _sum?: UserEmailConfigurationSumAggregateInputType
    _min?: UserEmailConfigurationMinAggregateInputType
    _max?: UserEmailConfigurationMaxAggregateInputType
  }

  export type UserEmailConfigurationGroupByOutputType = {
    id: string
    userId: string
    fromName: string | null
    fromEmail: string
    replyToEmail: string | null
    host: string
    port: number
    secure: boolean
    username: string
    encryptedSecret: string
    isVerified: boolean
    lastVerifiedAt: Date | null
    dailySendLimit: number
    imapHost: string | null
    imapPort: number | null
    imapSecure: boolean
    lastReplySyncAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: UserEmailConfigurationCountAggregateOutputType | null
    _avg: UserEmailConfigurationAvgAggregateOutputType | null
    _sum: UserEmailConfigurationSumAggregateOutputType | null
    _min: UserEmailConfigurationMinAggregateOutputType | null
    _max: UserEmailConfigurationMaxAggregateOutputType | null
  }

  type GetUserEmailConfigurationGroupByPayload<T extends UserEmailConfigurationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserEmailConfigurationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserEmailConfigurationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserEmailConfigurationGroupByOutputType[P]>
            : GetScalarType<T[P], UserEmailConfigurationGroupByOutputType[P]>
        }
      >
    >


  export type UserEmailConfigurationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    fromName?: boolean
    fromEmail?: boolean
    replyToEmail?: boolean
    host?: boolean
    port?: boolean
    secure?: boolean
    username?: boolean
    encryptedSecret?: boolean
    isVerified?: boolean
    lastVerifiedAt?: boolean
    dailySendLimit?: boolean
    imapHost?: boolean
    imapPort?: boolean
    imapSecure?: boolean
    lastReplySyncAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userEmailConfiguration"]>

  export type UserEmailConfigurationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    fromName?: boolean
    fromEmail?: boolean
    replyToEmail?: boolean
    host?: boolean
    port?: boolean
    secure?: boolean
    username?: boolean
    encryptedSecret?: boolean
    isVerified?: boolean
    lastVerifiedAt?: boolean
    dailySendLimit?: boolean
    imapHost?: boolean
    imapPort?: boolean
    imapSecure?: boolean
    lastReplySyncAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userEmailConfiguration"]>

  export type UserEmailConfigurationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    fromName?: boolean
    fromEmail?: boolean
    replyToEmail?: boolean
    host?: boolean
    port?: boolean
    secure?: boolean
    username?: boolean
    encryptedSecret?: boolean
    isVerified?: boolean
    lastVerifiedAt?: boolean
    dailySendLimit?: boolean
    imapHost?: boolean
    imapPort?: boolean
    imapSecure?: boolean
    lastReplySyncAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userEmailConfiguration"]>

  export type UserEmailConfigurationSelectScalar = {
    id?: boolean
    userId?: boolean
    fromName?: boolean
    fromEmail?: boolean
    replyToEmail?: boolean
    host?: boolean
    port?: boolean
    secure?: boolean
    username?: boolean
    encryptedSecret?: boolean
    isVerified?: boolean
    lastVerifiedAt?: boolean
    dailySendLimit?: boolean
    imapHost?: boolean
    imapPort?: boolean
    imapSecure?: boolean
    lastReplySyncAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserEmailConfigurationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "fromName" | "fromEmail" | "replyToEmail" | "host" | "port" | "secure" | "username" | "encryptedSecret" | "isVerified" | "lastVerifiedAt" | "dailySendLimit" | "imapHost" | "imapPort" | "imapSecure" | "lastReplySyncAt" | "createdAt" | "updatedAt", ExtArgs["result"]["userEmailConfiguration"]>
  export type UserEmailConfigurationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type UserEmailConfigurationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type UserEmailConfigurationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $UserEmailConfigurationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UserEmailConfiguration"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      fromName: string | null
      fromEmail: string
      replyToEmail: string | null
      host: string
      port: number
      secure: boolean
      username: string
      encryptedSecret: string
      isVerified: boolean
      lastVerifiedAt: Date | null
      dailySendLimit: number
      imapHost: string | null
      imapPort: number | null
      imapSecure: boolean
      lastReplySyncAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["userEmailConfiguration"]>
    composites: {}
  }

  type UserEmailConfigurationGetPayload<S extends boolean | null | undefined | UserEmailConfigurationDefaultArgs> = $Result.GetResult<Prisma.$UserEmailConfigurationPayload, S>

  type UserEmailConfigurationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserEmailConfigurationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserEmailConfigurationCountAggregateInputType | true
    }

  export interface UserEmailConfigurationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UserEmailConfiguration'], meta: { name: 'UserEmailConfiguration' } }
    /**
     * Find zero or one UserEmailConfiguration that matches the filter.
     * @param {UserEmailConfigurationFindUniqueArgs} args - Arguments to find a UserEmailConfiguration
     * @example
     * // Get one UserEmailConfiguration
     * const userEmailConfiguration = await prisma.userEmailConfiguration.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserEmailConfigurationFindUniqueArgs>(args: SelectSubset<T, UserEmailConfigurationFindUniqueArgs<ExtArgs>>): Prisma__UserEmailConfigurationClient<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one UserEmailConfiguration that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserEmailConfigurationFindUniqueOrThrowArgs} args - Arguments to find a UserEmailConfiguration
     * @example
     * // Get one UserEmailConfiguration
     * const userEmailConfiguration = await prisma.userEmailConfiguration.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserEmailConfigurationFindUniqueOrThrowArgs>(args: SelectSubset<T, UserEmailConfigurationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserEmailConfigurationClient<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserEmailConfiguration that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserEmailConfigurationFindFirstArgs} args - Arguments to find a UserEmailConfiguration
     * @example
     * // Get one UserEmailConfiguration
     * const userEmailConfiguration = await prisma.userEmailConfiguration.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserEmailConfigurationFindFirstArgs>(args?: SelectSubset<T, UserEmailConfigurationFindFirstArgs<ExtArgs>>): Prisma__UserEmailConfigurationClient<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserEmailConfiguration that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserEmailConfigurationFindFirstOrThrowArgs} args - Arguments to find a UserEmailConfiguration
     * @example
     * // Get one UserEmailConfiguration
     * const userEmailConfiguration = await prisma.userEmailConfiguration.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserEmailConfigurationFindFirstOrThrowArgs>(args?: SelectSubset<T, UserEmailConfigurationFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserEmailConfigurationClient<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more UserEmailConfigurations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserEmailConfigurationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UserEmailConfigurations
     * const userEmailConfigurations = await prisma.userEmailConfiguration.findMany()
     * 
     * // Get first 10 UserEmailConfigurations
     * const userEmailConfigurations = await prisma.userEmailConfiguration.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userEmailConfigurationWithIdOnly = await prisma.userEmailConfiguration.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserEmailConfigurationFindManyArgs>(args?: SelectSubset<T, UserEmailConfigurationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a UserEmailConfiguration.
     * @param {UserEmailConfigurationCreateArgs} args - Arguments to create a UserEmailConfiguration.
     * @example
     * // Create one UserEmailConfiguration
     * const UserEmailConfiguration = await prisma.userEmailConfiguration.create({
     *   data: {
     *     // ... data to create a UserEmailConfiguration
     *   }
     * })
     * 
     */
    create<T extends UserEmailConfigurationCreateArgs>(args: SelectSubset<T, UserEmailConfigurationCreateArgs<ExtArgs>>): Prisma__UserEmailConfigurationClient<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many UserEmailConfigurations.
     * @param {UserEmailConfigurationCreateManyArgs} args - Arguments to create many UserEmailConfigurations.
     * @example
     * // Create many UserEmailConfigurations
     * const userEmailConfiguration = await prisma.userEmailConfiguration.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserEmailConfigurationCreateManyArgs>(args?: SelectSubset<T, UserEmailConfigurationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UserEmailConfigurations and returns the data saved in the database.
     * @param {UserEmailConfigurationCreateManyAndReturnArgs} args - Arguments to create many UserEmailConfigurations.
     * @example
     * // Create many UserEmailConfigurations
     * const userEmailConfiguration = await prisma.userEmailConfiguration.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UserEmailConfigurations and only return the `id`
     * const userEmailConfigurationWithIdOnly = await prisma.userEmailConfiguration.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserEmailConfigurationCreateManyAndReturnArgs>(args?: SelectSubset<T, UserEmailConfigurationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a UserEmailConfiguration.
     * @param {UserEmailConfigurationDeleteArgs} args - Arguments to delete one UserEmailConfiguration.
     * @example
     * // Delete one UserEmailConfiguration
     * const UserEmailConfiguration = await prisma.userEmailConfiguration.delete({
     *   where: {
     *     // ... filter to delete one UserEmailConfiguration
     *   }
     * })
     * 
     */
    delete<T extends UserEmailConfigurationDeleteArgs>(args: SelectSubset<T, UserEmailConfigurationDeleteArgs<ExtArgs>>): Prisma__UserEmailConfigurationClient<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one UserEmailConfiguration.
     * @param {UserEmailConfigurationUpdateArgs} args - Arguments to update one UserEmailConfiguration.
     * @example
     * // Update one UserEmailConfiguration
     * const userEmailConfiguration = await prisma.userEmailConfiguration.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserEmailConfigurationUpdateArgs>(args: SelectSubset<T, UserEmailConfigurationUpdateArgs<ExtArgs>>): Prisma__UserEmailConfigurationClient<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more UserEmailConfigurations.
     * @param {UserEmailConfigurationDeleteManyArgs} args - Arguments to filter UserEmailConfigurations to delete.
     * @example
     * // Delete a few UserEmailConfigurations
     * const { count } = await prisma.userEmailConfiguration.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserEmailConfigurationDeleteManyArgs>(args?: SelectSubset<T, UserEmailConfigurationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserEmailConfigurations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserEmailConfigurationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UserEmailConfigurations
     * const userEmailConfiguration = await prisma.userEmailConfiguration.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserEmailConfigurationUpdateManyArgs>(args: SelectSubset<T, UserEmailConfigurationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserEmailConfigurations and returns the data updated in the database.
     * @param {UserEmailConfigurationUpdateManyAndReturnArgs} args - Arguments to update many UserEmailConfigurations.
     * @example
     * // Update many UserEmailConfigurations
     * const userEmailConfiguration = await prisma.userEmailConfiguration.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more UserEmailConfigurations and only return the `id`
     * const userEmailConfigurationWithIdOnly = await prisma.userEmailConfiguration.updateManyAndReturn({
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
    updateManyAndReturn<T extends UserEmailConfigurationUpdateManyAndReturnArgs>(args: SelectSubset<T, UserEmailConfigurationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one UserEmailConfiguration.
     * @param {UserEmailConfigurationUpsertArgs} args - Arguments to update or create a UserEmailConfiguration.
     * @example
     * // Update or create a UserEmailConfiguration
     * const userEmailConfiguration = await prisma.userEmailConfiguration.upsert({
     *   create: {
     *     // ... data to create a UserEmailConfiguration
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UserEmailConfiguration we want to update
     *   }
     * })
     */
    upsert<T extends UserEmailConfigurationUpsertArgs>(args: SelectSubset<T, UserEmailConfigurationUpsertArgs<ExtArgs>>): Prisma__UserEmailConfigurationClient<$Result.GetResult<Prisma.$UserEmailConfigurationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of UserEmailConfigurations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserEmailConfigurationCountArgs} args - Arguments to filter UserEmailConfigurations to count.
     * @example
     * // Count the number of UserEmailConfigurations
     * const count = await prisma.userEmailConfiguration.count({
     *   where: {
     *     // ... the filter for the UserEmailConfigurations we want to count
     *   }
     * })
    **/
    count<T extends UserEmailConfigurationCountArgs>(
      args?: Subset<T, UserEmailConfigurationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserEmailConfigurationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UserEmailConfiguration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserEmailConfigurationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserEmailConfigurationAggregateArgs>(args: Subset<T, UserEmailConfigurationAggregateArgs>): Prisma.PrismaPromise<GetUserEmailConfigurationAggregateType<T>>

    /**
     * Group by UserEmailConfiguration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserEmailConfigurationGroupByArgs} args - Group by arguments.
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
      T extends UserEmailConfigurationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserEmailConfigurationGroupByArgs['orderBy'] }
        : { orderBy?: UserEmailConfigurationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserEmailConfigurationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserEmailConfigurationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UserEmailConfiguration model
   */
  readonly fields: UserEmailConfigurationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UserEmailConfiguration.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserEmailConfigurationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the UserEmailConfiguration model
   */
  interface UserEmailConfigurationFieldRefs {
    readonly id: FieldRef<"UserEmailConfiguration", 'String'>
    readonly userId: FieldRef<"UserEmailConfiguration", 'String'>
    readonly fromName: FieldRef<"UserEmailConfiguration", 'String'>
    readonly fromEmail: FieldRef<"UserEmailConfiguration", 'String'>
    readonly replyToEmail: FieldRef<"UserEmailConfiguration", 'String'>
    readonly host: FieldRef<"UserEmailConfiguration", 'String'>
    readonly port: FieldRef<"UserEmailConfiguration", 'Int'>
    readonly secure: FieldRef<"UserEmailConfiguration", 'Boolean'>
    readonly username: FieldRef<"UserEmailConfiguration", 'String'>
    readonly encryptedSecret: FieldRef<"UserEmailConfiguration", 'String'>
    readonly isVerified: FieldRef<"UserEmailConfiguration", 'Boolean'>
    readonly lastVerifiedAt: FieldRef<"UserEmailConfiguration", 'DateTime'>
    readonly dailySendLimit: FieldRef<"UserEmailConfiguration", 'Int'>
    readonly imapHost: FieldRef<"UserEmailConfiguration", 'String'>
    readonly imapPort: FieldRef<"UserEmailConfiguration", 'Int'>
    readonly imapSecure: FieldRef<"UserEmailConfiguration", 'Boolean'>
    readonly lastReplySyncAt: FieldRef<"UserEmailConfiguration", 'DateTime'>
    readonly createdAt: FieldRef<"UserEmailConfiguration", 'DateTime'>
    readonly updatedAt: FieldRef<"UserEmailConfiguration", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * UserEmailConfiguration findUnique
   */
  export type UserEmailConfigurationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationInclude<ExtArgs> | null
    /**
     * Filter, which UserEmailConfiguration to fetch.
     */
    where: UserEmailConfigurationWhereUniqueInput
  }

  /**
   * UserEmailConfiguration findUniqueOrThrow
   */
  export type UserEmailConfigurationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationInclude<ExtArgs> | null
    /**
     * Filter, which UserEmailConfiguration to fetch.
     */
    where: UserEmailConfigurationWhereUniqueInput
  }

  /**
   * UserEmailConfiguration findFirst
   */
  export type UserEmailConfigurationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationInclude<ExtArgs> | null
    /**
     * Filter, which UserEmailConfiguration to fetch.
     */
    where?: UserEmailConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserEmailConfigurations to fetch.
     */
    orderBy?: UserEmailConfigurationOrderByWithRelationInput | UserEmailConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserEmailConfigurations.
     */
    cursor?: UserEmailConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserEmailConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserEmailConfigurations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserEmailConfigurations.
     */
    distinct?: UserEmailConfigurationScalarFieldEnum | UserEmailConfigurationScalarFieldEnum[]
  }

  /**
   * UserEmailConfiguration findFirstOrThrow
   */
  export type UserEmailConfigurationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationInclude<ExtArgs> | null
    /**
     * Filter, which UserEmailConfiguration to fetch.
     */
    where?: UserEmailConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserEmailConfigurations to fetch.
     */
    orderBy?: UserEmailConfigurationOrderByWithRelationInput | UserEmailConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserEmailConfigurations.
     */
    cursor?: UserEmailConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserEmailConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserEmailConfigurations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserEmailConfigurations.
     */
    distinct?: UserEmailConfigurationScalarFieldEnum | UserEmailConfigurationScalarFieldEnum[]
  }

  /**
   * UserEmailConfiguration findMany
   */
  export type UserEmailConfigurationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationInclude<ExtArgs> | null
    /**
     * Filter, which UserEmailConfigurations to fetch.
     */
    where?: UserEmailConfigurationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserEmailConfigurations to fetch.
     */
    orderBy?: UserEmailConfigurationOrderByWithRelationInput | UserEmailConfigurationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UserEmailConfigurations.
     */
    cursor?: UserEmailConfigurationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserEmailConfigurations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserEmailConfigurations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserEmailConfigurations.
     */
    distinct?: UserEmailConfigurationScalarFieldEnum | UserEmailConfigurationScalarFieldEnum[]
  }

  /**
   * UserEmailConfiguration create
   */
  export type UserEmailConfigurationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationInclude<ExtArgs> | null
    /**
     * The data needed to create a UserEmailConfiguration.
     */
    data: XOR<UserEmailConfigurationCreateInput, UserEmailConfigurationUncheckedCreateInput>
  }

  /**
   * UserEmailConfiguration createMany
   */
  export type UserEmailConfigurationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UserEmailConfigurations.
     */
    data: UserEmailConfigurationCreateManyInput | UserEmailConfigurationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UserEmailConfiguration createManyAndReturn
   */
  export type UserEmailConfigurationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * The data used to create many UserEmailConfigurations.
     */
    data: UserEmailConfigurationCreateManyInput | UserEmailConfigurationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * UserEmailConfiguration update
   */
  export type UserEmailConfigurationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationInclude<ExtArgs> | null
    /**
     * The data needed to update a UserEmailConfiguration.
     */
    data: XOR<UserEmailConfigurationUpdateInput, UserEmailConfigurationUncheckedUpdateInput>
    /**
     * Choose, which UserEmailConfiguration to update.
     */
    where: UserEmailConfigurationWhereUniqueInput
  }

  /**
   * UserEmailConfiguration updateMany
   */
  export type UserEmailConfigurationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UserEmailConfigurations.
     */
    data: XOR<UserEmailConfigurationUpdateManyMutationInput, UserEmailConfigurationUncheckedUpdateManyInput>
    /**
     * Filter which UserEmailConfigurations to update
     */
    where?: UserEmailConfigurationWhereInput
    /**
     * Limit how many UserEmailConfigurations to update.
     */
    limit?: number
  }

  /**
   * UserEmailConfiguration updateManyAndReturn
   */
  export type UserEmailConfigurationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * The data used to update UserEmailConfigurations.
     */
    data: XOR<UserEmailConfigurationUpdateManyMutationInput, UserEmailConfigurationUncheckedUpdateManyInput>
    /**
     * Filter which UserEmailConfigurations to update
     */
    where?: UserEmailConfigurationWhereInput
    /**
     * Limit how many UserEmailConfigurations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * UserEmailConfiguration upsert
   */
  export type UserEmailConfigurationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationInclude<ExtArgs> | null
    /**
     * The filter to search for the UserEmailConfiguration to update in case it exists.
     */
    where: UserEmailConfigurationWhereUniqueInput
    /**
     * In case the UserEmailConfiguration found by the `where` argument doesn't exist, create a new UserEmailConfiguration with this data.
     */
    create: XOR<UserEmailConfigurationCreateInput, UserEmailConfigurationUncheckedCreateInput>
    /**
     * In case the UserEmailConfiguration was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserEmailConfigurationUpdateInput, UserEmailConfigurationUncheckedUpdateInput>
  }

  /**
   * UserEmailConfiguration delete
   */
  export type UserEmailConfigurationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationInclude<ExtArgs> | null
    /**
     * Filter which UserEmailConfiguration to delete.
     */
    where: UserEmailConfigurationWhereUniqueInput
  }

  /**
   * UserEmailConfiguration deleteMany
   */
  export type UserEmailConfigurationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserEmailConfigurations to delete
     */
    where?: UserEmailConfigurationWhereInput
    /**
     * Limit how many UserEmailConfigurations to delete.
     */
    limit?: number
  }

  /**
   * UserEmailConfiguration without action
   */
  export type UserEmailConfigurationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserEmailConfiguration
     */
    select?: UserEmailConfigurationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserEmailConfiguration
     */
    omit?: UserEmailConfigurationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserEmailConfigurationInclude<ExtArgs> | null
  }


  /**
   * Model OutreachDraft
   */

  export type AggregateOutreachDraft = {
    _count: OutreachDraftCountAggregateOutputType | null
    _min: OutreachDraftMinAggregateOutputType | null
    _max: OutreachDraftMaxAggregateOutputType | null
  }

  export type OutreachDraftMinAggregateOutputType = {
    id: string | null
    userId: string | null
    discoveredListingId: string | null
    recipientEmail: string | null
    recipientName: string | null
    subject: string | null
    body: string | null
    status: $Enums.OutreachDraftStatus | null
    sentAt: Date | null
    messageId: string | null
    repliedAt: Date | null
    errorMessage: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OutreachDraftMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    discoveredListingId: string | null
    recipientEmail: string | null
    recipientName: string | null
    subject: string | null
    body: string | null
    status: $Enums.OutreachDraftStatus | null
    sentAt: Date | null
    messageId: string | null
    repliedAt: Date | null
    errorMessage: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OutreachDraftCountAggregateOutputType = {
    id: number
    userId: number
    discoveredListingId: number
    recipientEmail: number
    recipientName: number
    subject: number
    body: number
    auditSummary: number
    status: number
    sentAt: number
    messageId: number
    repliedAt: number
    errorMessage: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OutreachDraftMinAggregateInputType = {
    id?: true
    userId?: true
    discoveredListingId?: true
    recipientEmail?: true
    recipientName?: true
    subject?: true
    body?: true
    status?: true
    sentAt?: true
    messageId?: true
    repliedAt?: true
    errorMessage?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OutreachDraftMaxAggregateInputType = {
    id?: true
    userId?: true
    discoveredListingId?: true
    recipientEmail?: true
    recipientName?: true
    subject?: true
    body?: true
    status?: true
    sentAt?: true
    messageId?: true
    repliedAt?: true
    errorMessage?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OutreachDraftCountAggregateInputType = {
    id?: true
    userId?: true
    discoveredListingId?: true
    recipientEmail?: true
    recipientName?: true
    subject?: true
    body?: true
    auditSummary?: true
    status?: true
    sentAt?: true
    messageId?: true
    repliedAt?: true
    errorMessage?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OutreachDraftAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutreachDraft to aggregate.
     */
    where?: OutreachDraftWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachDrafts to fetch.
     */
    orderBy?: OutreachDraftOrderByWithRelationInput | OutreachDraftOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OutreachDraftWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachDrafts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachDrafts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OutreachDrafts
    **/
    _count?: true | OutreachDraftCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OutreachDraftMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OutreachDraftMaxAggregateInputType
  }

  export type GetOutreachDraftAggregateType<T extends OutreachDraftAggregateArgs> = {
        [P in keyof T & keyof AggregateOutreachDraft]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOutreachDraft[P]>
      : GetScalarType<T[P], AggregateOutreachDraft[P]>
  }




  export type OutreachDraftGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutreachDraftWhereInput
    orderBy?: OutreachDraftOrderByWithAggregationInput | OutreachDraftOrderByWithAggregationInput[]
    by: OutreachDraftScalarFieldEnum[] | OutreachDraftScalarFieldEnum
    having?: OutreachDraftScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OutreachDraftCountAggregateInputType | true
    _min?: OutreachDraftMinAggregateInputType
    _max?: OutreachDraftMaxAggregateInputType
  }

  export type OutreachDraftGroupByOutputType = {
    id: string
    userId: string
    discoveredListingId: string
    recipientEmail: string
    recipientName: string | null
    subject: string
    body: string
    auditSummary: JsonValue | null
    status: $Enums.OutreachDraftStatus
    sentAt: Date | null
    messageId: string | null
    repliedAt: Date | null
    errorMessage: string | null
    createdAt: Date
    updatedAt: Date
    _count: OutreachDraftCountAggregateOutputType | null
    _min: OutreachDraftMinAggregateOutputType | null
    _max: OutreachDraftMaxAggregateOutputType | null
  }

  type GetOutreachDraftGroupByPayload<T extends OutreachDraftGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OutreachDraftGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OutreachDraftGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OutreachDraftGroupByOutputType[P]>
            : GetScalarType<T[P], OutreachDraftGroupByOutputType[P]>
        }
      >
    >


  export type OutreachDraftSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    discoveredListingId?: boolean
    recipientEmail?: boolean
    recipientName?: boolean
    subject?: boolean
    body?: boolean
    auditSummary?: boolean
    status?: boolean
    sentAt?: boolean
    messageId?: boolean
    repliedAt?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    followUps?: boolean | OutreachDraft$followUpsArgs<ExtArgs>
    replies?: boolean | OutreachDraft$repliesArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    discoveredListing?: boolean | DiscoveredListingDefaultArgs<ExtArgs>
    _count?: boolean | OutreachDraftCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["outreachDraft"]>

  export type OutreachDraftSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    discoveredListingId?: boolean
    recipientEmail?: boolean
    recipientName?: boolean
    subject?: boolean
    body?: boolean
    auditSummary?: boolean
    status?: boolean
    sentAt?: boolean
    messageId?: boolean
    repliedAt?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    discoveredListing?: boolean | DiscoveredListingDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["outreachDraft"]>

  export type OutreachDraftSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    discoveredListingId?: boolean
    recipientEmail?: boolean
    recipientName?: boolean
    subject?: boolean
    body?: boolean
    auditSummary?: boolean
    status?: boolean
    sentAt?: boolean
    messageId?: boolean
    repliedAt?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    discoveredListing?: boolean | DiscoveredListingDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["outreachDraft"]>

  export type OutreachDraftSelectScalar = {
    id?: boolean
    userId?: boolean
    discoveredListingId?: boolean
    recipientEmail?: boolean
    recipientName?: boolean
    subject?: boolean
    body?: boolean
    auditSummary?: boolean
    status?: boolean
    sentAt?: boolean
    messageId?: boolean
    repliedAt?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OutreachDraftOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "discoveredListingId" | "recipientEmail" | "recipientName" | "subject" | "body" | "auditSummary" | "status" | "sentAt" | "messageId" | "repliedAt" | "errorMessage" | "createdAt" | "updatedAt", ExtArgs["result"]["outreachDraft"]>
  export type OutreachDraftInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    followUps?: boolean | OutreachDraft$followUpsArgs<ExtArgs>
    replies?: boolean | OutreachDraft$repliesArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    discoveredListing?: boolean | DiscoveredListingDefaultArgs<ExtArgs>
    _count?: boolean | OutreachDraftCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OutreachDraftIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    discoveredListing?: boolean | DiscoveredListingDefaultArgs<ExtArgs>
  }
  export type OutreachDraftIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    discoveredListing?: boolean | DiscoveredListingDefaultArgs<ExtArgs>
  }

  export type $OutreachDraftPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OutreachDraft"
    objects: {
      followUps: Prisma.$OutreachFollowUpPayload<ExtArgs>[]
      replies: Prisma.$OutreachReplyPayload<ExtArgs>[]
      user: Prisma.$UserPayload<ExtArgs>
      discoveredListing: Prisma.$DiscoveredListingPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      discoveredListingId: string
      recipientEmail: string
      recipientName: string | null
      subject: string
      body: string
      auditSummary: Prisma.JsonValue | null
      status: $Enums.OutreachDraftStatus
      sentAt: Date | null
      messageId: string | null
      repliedAt: Date | null
      errorMessage: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["outreachDraft"]>
    composites: {}
  }

  type OutreachDraftGetPayload<S extends boolean | null | undefined | OutreachDraftDefaultArgs> = $Result.GetResult<Prisma.$OutreachDraftPayload, S>

  type OutreachDraftCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OutreachDraftFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OutreachDraftCountAggregateInputType | true
    }

  export interface OutreachDraftDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OutreachDraft'], meta: { name: 'OutreachDraft' } }
    /**
     * Find zero or one OutreachDraft that matches the filter.
     * @param {OutreachDraftFindUniqueArgs} args - Arguments to find a OutreachDraft
     * @example
     * // Get one OutreachDraft
     * const outreachDraft = await prisma.outreachDraft.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OutreachDraftFindUniqueArgs>(args: SelectSubset<T, OutreachDraftFindUniqueArgs<ExtArgs>>): Prisma__OutreachDraftClient<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OutreachDraft that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OutreachDraftFindUniqueOrThrowArgs} args - Arguments to find a OutreachDraft
     * @example
     * // Get one OutreachDraft
     * const outreachDraft = await prisma.outreachDraft.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OutreachDraftFindUniqueOrThrowArgs>(args: SelectSubset<T, OutreachDraftFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OutreachDraftClient<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OutreachDraft that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachDraftFindFirstArgs} args - Arguments to find a OutreachDraft
     * @example
     * // Get one OutreachDraft
     * const outreachDraft = await prisma.outreachDraft.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OutreachDraftFindFirstArgs>(args?: SelectSubset<T, OutreachDraftFindFirstArgs<ExtArgs>>): Prisma__OutreachDraftClient<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OutreachDraft that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachDraftFindFirstOrThrowArgs} args - Arguments to find a OutreachDraft
     * @example
     * // Get one OutreachDraft
     * const outreachDraft = await prisma.outreachDraft.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OutreachDraftFindFirstOrThrowArgs>(args?: SelectSubset<T, OutreachDraftFindFirstOrThrowArgs<ExtArgs>>): Prisma__OutreachDraftClient<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OutreachDrafts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachDraftFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OutreachDrafts
     * const outreachDrafts = await prisma.outreachDraft.findMany()
     * 
     * // Get first 10 OutreachDrafts
     * const outreachDrafts = await prisma.outreachDraft.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const outreachDraftWithIdOnly = await prisma.outreachDraft.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OutreachDraftFindManyArgs>(args?: SelectSubset<T, OutreachDraftFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OutreachDraft.
     * @param {OutreachDraftCreateArgs} args - Arguments to create a OutreachDraft.
     * @example
     * // Create one OutreachDraft
     * const OutreachDraft = await prisma.outreachDraft.create({
     *   data: {
     *     // ... data to create a OutreachDraft
     *   }
     * })
     * 
     */
    create<T extends OutreachDraftCreateArgs>(args: SelectSubset<T, OutreachDraftCreateArgs<ExtArgs>>): Prisma__OutreachDraftClient<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OutreachDrafts.
     * @param {OutreachDraftCreateManyArgs} args - Arguments to create many OutreachDrafts.
     * @example
     * // Create many OutreachDrafts
     * const outreachDraft = await prisma.outreachDraft.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OutreachDraftCreateManyArgs>(args?: SelectSubset<T, OutreachDraftCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OutreachDrafts and returns the data saved in the database.
     * @param {OutreachDraftCreateManyAndReturnArgs} args - Arguments to create many OutreachDrafts.
     * @example
     * // Create many OutreachDrafts
     * const outreachDraft = await prisma.outreachDraft.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OutreachDrafts and only return the `id`
     * const outreachDraftWithIdOnly = await prisma.outreachDraft.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OutreachDraftCreateManyAndReturnArgs>(args?: SelectSubset<T, OutreachDraftCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OutreachDraft.
     * @param {OutreachDraftDeleteArgs} args - Arguments to delete one OutreachDraft.
     * @example
     * // Delete one OutreachDraft
     * const OutreachDraft = await prisma.outreachDraft.delete({
     *   where: {
     *     // ... filter to delete one OutreachDraft
     *   }
     * })
     * 
     */
    delete<T extends OutreachDraftDeleteArgs>(args: SelectSubset<T, OutreachDraftDeleteArgs<ExtArgs>>): Prisma__OutreachDraftClient<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OutreachDraft.
     * @param {OutreachDraftUpdateArgs} args - Arguments to update one OutreachDraft.
     * @example
     * // Update one OutreachDraft
     * const outreachDraft = await prisma.outreachDraft.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OutreachDraftUpdateArgs>(args: SelectSubset<T, OutreachDraftUpdateArgs<ExtArgs>>): Prisma__OutreachDraftClient<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OutreachDrafts.
     * @param {OutreachDraftDeleteManyArgs} args - Arguments to filter OutreachDrafts to delete.
     * @example
     * // Delete a few OutreachDrafts
     * const { count } = await prisma.outreachDraft.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OutreachDraftDeleteManyArgs>(args?: SelectSubset<T, OutreachDraftDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutreachDrafts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachDraftUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OutreachDrafts
     * const outreachDraft = await prisma.outreachDraft.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OutreachDraftUpdateManyArgs>(args: SelectSubset<T, OutreachDraftUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutreachDrafts and returns the data updated in the database.
     * @param {OutreachDraftUpdateManyAndReturnArgs} args - Arguments to update many OutreachDrafts.
     * @example
     * // Update many OutreachDrafts
     * const outreachDraft = await prisma.outreachDraft.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OutreachDrafts and only return the `id`
     * const outreachDraftWithIdOnly = await prisma.outreachDraft.updateManyAndReturn({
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
    updateManyAndReturn<T extends OutreachDraftUpdateManyAndReturnArgs>(args: SelectSubset<T, OutreachDraftUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OutreachDraft.
     * @param {OutreachDraftUpsertArgs} args - Arguments to update or create a OutreachDraft.
     * @example
     * // Update or create a OutreachDraft
     * const outreachDraft = await prisma.outreachDraft.upsert({
     *   create: {
     *     // ... data to create a OutreachDraft
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OutreachDraft we want to update
     *   }
     * })
     */
    upsert<T extends OutreachDraftUpsertArgs>(args: SelectSubset<T, OutreachDraftUpsertArgs<ExtArgs>>): Prisma__OutreachDraftClient<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OutreachDrafts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachDraftCountArgs} args - Arguments to filter OutreachDrafts to count.
     * @example
     * // Count the number of OutreachDrafts
     * const count = await prisma.outreachDraft.count({
     *   where: {
     *     // ... the filter for the OutreachDrafts we want to count
     *   }
     * })
    **/
    count<T extends OutreachDraftCountArgs>(
      args?: Subset<T, OutreachDraftCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OutreachDraftCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OutreachDraft.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachDraftAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OutreachDraftAggregateArgs>(args: Subset<T, OutreachDraftAggregateArgs>): Prisma.PrismaPromise<GetOutreachDraftAggregateType<T>>

    /**
     * Group by OutreachDraft.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachDraftGroupByArgs} args - Group by arguments.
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
      T extends OutreachDraftGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OutreachDraftGroupByArgs['orderBy'] }
        : { orderBy?: OutreachDraftGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OutreachDraftGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOutreachDraftGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OutreachDraft model
   */
  readonly fields: OutreachDraftFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OutreachDraft.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OutreachDraftClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    followUps<T extends OutreachDraft$followUpsArgs<ExtArgs> = {}>(args?: Subset<T, OutreachDraft$followUpsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    replies<T extends OutreachDraft$repliesArgs<ExtArgs> = {}>(args?: Subset<T, OutreachDraft$repliesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    discoveredListing<T extends DiscoveredListingDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DiscoveredListingDefaultArgs<ExtArgs>>): Prisma__DiscoveredListingClient<$Result.GetResult<Prisma.$DiscoveredListingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the OutreachDraft model
   */
  interface OutreachDraftFieldRefs {
    readonly id: FieldRef<"OutreachDraft", 'String'>
    readonly userId: FieldRef<"OutreachDraft", 'String'>
    readonly discoveredListingId: FieldRef<"OutreachDraft", 'String'>
    readonly recipientEmail: FieldRef<"OutreachDraft", 'String'>
    readonly recipientName: FieldRef<"OutreachDraft", 'String'>
    readonly subject: FieldRef<"OutreachDraft", 'String'>
    readonly body: FieldRef<"OutreachDraft", 'String'>
    readonly auditSummary: FieldRef<"OutreachDraft", 'Json'>
    readonly status: FieldRef<"OutreachDraft", 'OutreachDraftStatus'>
    readonly sentAt: FieldRef<"OutreachDraft", 'DateTime'>
    readonly messageId: FieldRef<"OutreachDraft", 'String'>
    readonly repliedAt: FieldRef<"OutreachDraft", 'DateTime'>
    readonly errorMessage: FieldRef<"OutreachDraft", 'String'>
    readonly createdAt: FieldRef<"OutreachDraft", 'DateTime'>
    readonly updatedAt: FieldRef<"OutreachDraft", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OutreachDraft findUnique
   */
  export type OutreachDraftFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
    /**
     * Filter, which OutreachDraft to fetch.
     */
    where: OutreachDraftWhereUniqueInput
  }

  /**
   * OutreachDraft findUniqueOrThrow
   */
  export type OutreachDraftFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
    /**
     * Filter, which OutreachDraft to fetch.
     */
    where: OutreachDraftWhereUniqueInput
  }

  /**
   * OutreachDraft findFirst
   */
  export type OutreachDraftFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
    /**
     * Filter, which OutreachDraft to fetch.
     */
    where?: OutreachDraftWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachDrafts to fetch.
     */
    orderBy?: OutreachDraftOrderByWithRelationInput | OutreachDraftOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutreachDrafts.
     */
    cursor?: OutreachDraftWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachDrafts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachDrafts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutreachDrafts.
     */
    distinct?: OutreachDraftScalarFieldEnum | OutreachDraftScalarFieldEnum[]
  }

  /**
   * OutreachDraft findFirstOrThrow
   */
  export type OutreachDraftFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
    /**
     * Filter, which OutreachDraft to fetch.
     */
    where?: OutreachDraftWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachDrafts to fetch.
     */
    orderBy?: OutreachDraftOrderByWithRelationInput | OutreachDraftOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutreachDrafts.
     */
    cursor?: OutreachDraftWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachDrafts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachDrafts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutreachDrafts.
     */
    distinct?: OutreachDraftScalarFieldEnum | OutreachDraftScalarFieldEnum[]
  }

  /**
   * OutreachDraft findMany
   */
  export type OutreachDraftFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
    /**
     * Filter, which OutreachDrafts to fetch.
     */
    where?: OutreachDraftWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachDrafts to fetch.
     */
    orderBy?: OutreachDraftOrderByWithRelationInput | OutreachDraftOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OutreachDrafts.
     */
    cursor?: OutreachDraftWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachDrafts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachDrafts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutreachDrafts.
     */
    distinct?: OutreachDraftScalarFieldEnum | OutreachDraftScalarFieldEnum[]
  }

  /**
   * OutreachDraft create
   */
  export type OutreachDraftCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
    /**
     * The data needed to create a OutreachDraft.
     */
    data: XOR<OutreachDraftCreateInput, OutreachDraftUncheckedCreateInput>
  }

  /**
   * OutreachDraft createMany
   */
  export type OutreachDraftCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OutreachDrafts.
     */
    data: OutreachDraftCreateManyInput | OutreachDraftCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutreachDraft createManyAndReturn
   */
  export type OutreachDraftCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * The data used to create many OutreachDrafts.
     */
    data: OutreachDraftCreateManyInput | OutreachDraftCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OutreachDraft update
   */
  export type OutreachDraftUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
    /**
     * The data needed to update a OutreachDraft.
     */
    data: XOR<OutreachDraftUpdateInput, OutreachDraftUncheckedUpdateInput>
    /**
     * Choose, which OutreachDraft to update.
     */
    where: OutreachDraftWhereUniqueInput
  }

  /**
   * OutreachDraft updateMany
   */
  export type OutreachDraftUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OutreachDrafts.
     */
    data: XOR<OutreachDraftUpdateManyMutationInput, OutreachDraftUncheckedUpdateManyInput>
    /**
     * Filter which OutreachDrafts to update
     */
    where?: OutreachDraftWhereInput
    /**
     * Limit how many OutreachDrafts to update.
     */
    limit?: number
  }

  /**
   * OutreachDraft updateManyAndReturn
   */
  export type OutreachDraftUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * The data used to update OutreachDrafts.
     */
    data: XOR<OutreachDraftUpdateManyMutationInput, OutreachDraftUncheckedUpdateManyInput>
    /**
     * Filter which OutreachDrafts to update
     */
    where?: OutreachDraftWhereInput
    /**
     * Limit how many OutreachDrafts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * OutreachDraft upsert
   */
  export type OutreachDraftUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
    /**
     * The filter to search for the OutreachDraft to update in case it exists.
     */
    where: OutreachDraftWhereUniqueInput
    /**
     * In case the OutreachDraft found by the `where` argument doesn't exist, create a new OutreachDraft with this data.
     */
    create: XOR<OutreachDraftCreateInput, OutreachDraftUncheckedCreateInput>
    /**
     * In case the OutreachDraft was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OutreachDraftUpdateInput, OutreachDraftUncheckedUpdateInput>
  }

  /**
   * OutreachDraft delete
   */
  export type OutreachDraftDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
    /**
     * Filter which OutreachDraft to delete.
     */
    where: OutreachDraftWhereUniqueInput
  }

  /**
   * OutreachDraft deleteMany
   */
  export type OutreachDraftDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutreachDrafts to delete
     */
    where?: OutreachDraftWhereInput
    /**
     * Limit how many OutreachDrafts to delete.
     */
    limit?: number
  }

  /**
   * OutreachDraft.followUps
   */
  export type OutreachDraft$followUpsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpInclude<ExtArgs> | null
    where?: OutreachFollowUpWhereInput
    orderBy?: OutreachFollowUpOrderByWithRelationInput | OutreachFollowUpOrderByWithRelationInput[]
    cursor?: OutreachFollowUpWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OutreachFollowUpScalarFieldEnum | OutreachFollowUpScalarFieldEnum[]
  }

  /**
   * OutreachDraft.replies
   */
  export type OutreachDraft$repliesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyInclude<ExtArgs> | null
    where?: OutreachReplyWhereInput
    orderBy?: OutreachReplyOrderByWithRelationInput | OutreachReplyOrderByWithRelationInput[]
    cursor?: OutreachReplyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OutreachReplyScalarFieldEnum | OutreachReplyScalarFieldEnum[]
  }

  /**
   * OutreachDraft without action
   */
  export type OutreachDraftDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachDraft
     */
    select?: OutreachDraftSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachDraft
     */
    omit?: OutreachDraftOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachDraftInclude<ExtArgs> | null
  }


  /**
   * Model OutreachFollowUp
   */

  export type AggregateOutreachFollowUp = {
    _count: OutreachFollowUpCountAggregateOutputType | null
    _avg: OutreachFollowUpAvgAggregateOutputType | null
    _sum: OutreachFollowUpSumAggregateOutputType | null
    _min: OutreachFollowUpMinAggregateOutputType | null
    _max: OutreachFollowUpMaxAggregateOutputType | null
  }

  export type OutreachFollowUpAvgAggregateOutputType = {
    stepNumber: number | null
  }

  export type OutreachFollowUpSumAggregateOutputType = {
    stepNumber: number | null
  }

  export type OutreachFollowUpMinAggregateOutputType = {
    id: string | null
    outreachDraftId: string | null
    stepNumber: number | null
    subject: string | null
    body: string | null
    status: $Enums.OutreachDraftStatus | null
    scheduledAt: Date | null
    sentAt: Date | null
    messageId: string | null
    errorMessage: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OutreachFollowUpMaxAggregateOutputType = {
    id: string | null
    outreachDraftId: string | null
    stepNumber: number | null
    subject: string | null
    body: string | null
    status: $Enums.OutreachDraftStatus | null
    scheduledAt: Date | null
    sentAt: Date | null
    messageId: string | null
    errorMessage: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OutreachFollowUpCountAggregateOutputType = {
    id: number
    outreachDraftId: number
    stepNumber: number
    subject: number
    body: number
    status: number
    scheduledAt: number
    sentAt: number
    messageId: number
    errorMessage: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OutreachFollowUpAvgAggregateInputType = {
    stepNumber?: true
  }

  export type OutreachFollowUpSumAggregateInputType = {
    stepNumber?: true
  }

  export type OutreachFollowUpMinAggregateInputType = {
    id?: true
    outreachDraftId?: true
    stepNumber?: true
    subject?: true
    body?: true
    status?: true
    scheduledAt?: true
    sentAt?: true
    messageId?: true
    errorMessage?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OutreachFollowUpMaxAggregateInputType = {
    id?: true
    outreachDraftId?: true
    stepNumber?: true
    subject?: true
    body?: true
    status?: true
    scheduledAt?: true
    sentAt?: true
    messageId?: true
    errorMessage?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OutreachFollowUpCountAggregateInputType = {
    id?: true
    outreachDraftId?: true
    stepNumber?: true
    subject?: true
    body?: true
    status?: true
    scheduledAt?: true
    sentAt?: true
    messageId?: true
    errorMessage?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OutreachFollowUpAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutreachFollowUp to aggregate.
     */
    where?: OutreachFollowUpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachFollowUps to fetch.
     */
    orderBy?: OutreachFollowUpOrderByWithRelationInput | OutreachFollowUpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OutreachFollowUpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachFollowUps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachFollowUps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OutreachFollowUps
    **/
    _count?: true | OutreachFollowUpCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OutreachFollowUpAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OutreachFollowUpSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OutreachFollowUpMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OutreachFollowUpMaxAggregateInputType
  }

  export type GetOutreachFollowUpAggregateType<T extends OutreachFollowUpAggregateArgs> = {
        [P in keyof T & keyof AggregateOutreachFollowUp]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOutreachFollowUp[P]>
      : GetScalarType<T[P], AggregateOutreachFollowUp[P]>
  }




  export type OutreachFollowUpGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutreachFollowUpWhereInput
    orderBy?: OutreachFollowUpOrderByWithAggregationInput | OutreachFollowUpOrderByWithAggregationInput[]
    by: OutreachFollowUpScalarFieldEnum[] | OutreachFollowUpScalarFieldEnum
    having?: OutreachFollowUpScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OutreachFollowUpCountAggregateInputType | true
    _avg?: OutreachFollowUpAvgAggregateInputType
    _sum?: OutreachFollowUpSumAggregateInputType
    _min?: OutreachFollowUpMinAggregateInputType
    _max?: OutreachFollowUpMaxAggregateInputType
  }

  export type OutreachFollowUpGroupByOutputType = {
    id: string
    outreachDraftId: string
    stepNumber: number
    subject: string
    body: string
    status: $Enums.OutreachDraftStatus
    scheduledAt: Date | null
    sentAt: Date | null
    messageId: string | null
    errorMessage: string | null
    createdAt: Date
    updatedAt: Date
    _count: OutreachFollowUpCountAggregateOutputType | null
    _avg: OutreachFollowUpAvgAggregateOutputType | null
    _sum: OutreachFollowUpSumAggregateOutputType | null
    _min: OutreachFollowUpMinAggregateOutputType | null
    _max: OutreachFollowUpMaxAggregateOutputType | null
  }

  type GetOutreachFollowUpGroupByPayload<T extends OutreachFollowUpGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OutreachFollowUpGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OutreachFollowUpGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OutreachFollowUpGroupByOutputType[P]>
            : GetScalarType<T[P], OutreachFollowUpGroupByOutputType[P]>
        }
      >
    >


  export type OutreachFollowUpSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    outreachDraftId?: boolean
    stepNumber?: boolean
    subject?: boolean
    body?: boolean
    status?: boolean
    scheduledAt?: boolean
    sentAt?: boolean
    messageId?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["outreachFollowUp"]>

  export type OutreachFollowUpSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    outreachDraftId?: boolean
    stepNumber?: boolean
    subject?: boolean
    body?: boolean
    status?: boolean
    scheduledAt?: boolean
    sentAt?: boolean
    messageId?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["outreachFollowUp"]>

  export type OutreachFollowUpSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    outreachDraftId?: boolean
    stepNumber?: boolean
    subject?: boolean
    body?: boolean
    status?: boolean
    scheduledAt?: boolean
    sentAt?: boolean
    messageId?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["outreachFollowUp"]>

  export type OutreachFollowUpSelectScalar = {
    id?: boolean
    outreachDraftId?: boolean
    stepNumber?: boolean
    subject?: boolean
    body?: boolean
    status?: boolean
    scheduledAt?: boolean
    sentAt?: boolean
    messageId?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OutreachFollowUpOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "outreachDraftId" | "stepNumber" | "subject" | "body" | "status" | "scheduledAt" | "sentAt" | "messageId" | "errorMessage" | "createdAt" | "updatedAt", ExtArgs["result"]["outreachFollowUp"]>
  export type OutreachFollowUpInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }
  export type OutreachFollowUpIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }
  export type OutreachFollowUpIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }

  export type $OutreachFollowUpPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OutreachFollowUp"
    objects: {
      outreachDraft: Prisma.$OutreachDraftPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      outreachDraftId: string
      stepNumber: number
      subject: string
      body: string
      status: $Enums.OutreachDraftStatus
      scheduledAt: Date | null
      sentAt: Date | null
      messageId: string | null
      errorMessage: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["outreachFollowUp"]>
    composites: {}
  }

  type OutreachFollowUpGetPayload<S extends boolean | null | undefined | OutreachFollowUpDefaultArgs> = $Result.GetResult<Prisma.$OutreachFollowUpPayload, S>

  type OutreachFollowUpCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OutreachFollowUpFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OutreachFollowUpCountAggregateInputType | true
    }

  export interface OutreachFollowUpDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OutreachFollowUp'], meta: { name: 'OutreachFollowUp' } }
    /**
     * Find zero or one OutreachFollowUp that matches the filter.
     * @param {OutreachFollowUpFindUniqueArgs} args - Arguments to find a OutreachFollowUp
     * @example
     * // Get one OutreachFollowUp
     * const outreachFollowUp = await prisma.outreachFollowUp.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OutreachFollowUpFindUniqueArgs>(args: SelectSubset<T, OutreachFollowUpFindUniqueArgs<ExtArgs>>): Prisma__OutreachFollowUpClient<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OutreachFollowUp that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OutreachFollowUpFindUniqueOrThrowArgs} args - Arguments to find a OutreachFollowUp
     * @example
     * // Get one OutreachFollowUp
     * const outreachFollowUp = await prisma.outreachFollowUp.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OutreachFollowUpFindUniqueOrThrowArgs>(args: SelectSubset<T, OutreachFollowUpFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OutreachFollowUpClient<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OutreachFollowUp that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachFollowUpFindFirstArgs} args - Arguments to find a OutreachFollowUp
     * @example
     * // Get one OutreachFollowUp
     * const outreachFollowUp = await prisma.outreachFollowUp.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OutreachFollowUpFindFirstArgs>(args?: SelectSubset<T, OutreachFollowUpFindFirstArgs<ExtArgs>>): Prisma__OutreachFollowUpClient<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OutreachFollowUp that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachFollowUpFindFirstOrThrowArgs} args - Arguments to find a OutreachFollowUp
     * @example
     * // Get one OutreachFollowUp
     * const outreachFollowUp = await prisma.outreachFollowUp.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OutreachFollowUpFindFirstOrThrowArgs>(args?: SelectSubset<T, OutreachFollowUpFindFirstOrThrowArgs<ExtArgs>>): Prisma__OutreachFollowUpClient<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OutreachFollowUps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachFollowUpFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OutreachFollowUps
     * const outreachFollowUps = await prisma.outreachFollowUp.findMany()
     * 
     * // Get first 10 OutreachFollowUps
     * const outreachFollowUps = await prisma.outreachFollowUp.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const outreachFollowUpWithIdOnly = await prisma.outreachFollowUp.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OutreachFollowUpFindManyArgs>(args?: SelectSubset<T, OutreachFollowUpFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OutreachFollowUp.
     * @param {OutreachFollowUpCreateArgs} args - Arguments to create a OutreachFollowUp.
     * @example
     * // Create one OutreachFollowUp
     * const OutreachFollowUp = await prisma.outreachFollowUp.create({
     *   data: {
     *     // ... data to create a OutreachFollowUp
     *   }
     * })
     * 
     */
    create<T extends OutreachFollowUpCreateArgs>(args: SelectSubset<T, OutreachFollowUpCreateArgs<ExtArgs>>): Prisma__OutreachFollowUpClient<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OutreachFollowUps.
     * @param {OutreachFollowUpCreateManyArgs} args - Arguments to create many OutreachFollowUps.
     * @example
     * // Create many OutreachFollowUps
     * const outreachFollowUp = await prisma.outreachFollowUp.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OutreachFollowUpCreateManyArgs>(args?: SelectSubset<T, OutreachFollowUpCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OutreachFollowUps and returns the data saved in the database.
     * @param {OutreachFollowUpCreateManyAndReturnArgs} args - Arguments to create many OutreachFollowUps.
     * @example
     * // Create many OutreachFollowUps
     * const outreachFollowUp = await prisma.outreachFollowUp.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OutreachFollowUps and only return the `id`
     * const outreachFollowUpWithIdOnly = await prisma.outreachFollowUp.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OutreachFollowUpCreateManyAndReturnArgs>(args?: SelectSubset<T, OutreachFollowUpCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OutreachFollowUp.
     * @param {OutreachFollowUpDeleteArgs} args - Arguments to delete one OutreachFollowUp.
     * @example
     * // Delete one OutreachFollowUp
     * const OutreachFollowUp = await prisma.outreachFollowUp.delete({
     *   where: {
     *     // ... filter to delete one OutreachFollowUp
     *   }
     * })
     * 
     */
    delete<T extends OutreachFollowUpDeleteArgs>(args: SelectSubset<T, OutreachFollowUpDeleteArgs<ExtArgs>>): Prisma__OutreachFollowUpClient<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OutreachFollowUp.
     * @param {OutreachFollowUpUpdateArgs} args - Arguments to update one OutreachFollowUp.
     * @example
     * // Update one OutreachFollowUp
     * const outreachFollowUp = await prisma.outreachFollowUp.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OutreachFollowUpUpdateArgs>(args: SelectSubset<T, OutreachFollowUpUpdateArgs<ExtArgs>>): Prisma__OutreachFollowUpClient<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OutreachFollowUps.
     * @param {OutreachFollowUpDeleteManyArgs} args - Arguments to filter OutreachFollowUps to delete.
     * @example
     * // Delete a few OutreachFollowUps
     * const { count } = await prisma.outreachFollowUp.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OutreachFollowUpDeleteManyArgs>(args?: SelectSubset<T, OutreachFollowUpDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutreachFollowUps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachFollowUpUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OutreachFollowUps
     * const outreachFollowUp = await prisma.outreachFollowUp.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OutreachFollowUpUpdateManyArgs>(args: SelectSubset<T, OutreachFollowUpUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutreachFollowUps and returns the data updated in the database.
     * @param {OutreachFollowUpUpdateManyAndReturnArgs} args - Arguments to update many OutreachFollowUps.
     * @example
     * // Update many OutreachFollowUps
     * const outreachFollowUp = await prisma.outreachFollowUp.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OutreachFollowUps and only return the `id`
     * const outreachFollowUpWithIdOnly = await prisma.outreachFollowUp.updateManyAndReturn({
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
    updateManyAndReturn<T extends OutreachFollowUpUpdateManyAndReturnArgs>(args: SelectSubset<T, OutreachFollowUpUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OutreachFollowUp.
     * @param {OutreachFollowUpUpsertArgs} args - Arguments to update or create a OutreachFollowUp.
     * @example
     * // Update or create a OutreachFollowUp
     * const outreachFollowUp = await prisma.outreachFollowUp.upsert({
     *   create: {
     *     // ... data to create a OutreachFollowUp
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OutreachFollowUp we want to update
     *   }
     * })
     */
    upsert<T extends OutreachFollowUpUpsertArgs>(args: SelectSubset<T, OutreachFollowUpUpsertArgs<ExtArgs>>): Prisma__OutreachFollowUpClient<$Result.GetResult<Prisma.$OutreachFollowUpPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OutreachFollowUps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachFollowUpCountArgs} args - Arguments to filter OutreachFollowUps to count.
     * @example
     * // Count the number of OutreachFollowUps
     * const count = await prisma.outreachFollowUp.count({
     *   where: {
     *     // ... the filter for the OutreachFollowUps we want to count
     *   }
     * })
    **/
    count<T extends OutreachFollowUpCountArgs>(
      args?: Subset<T, OutreachFollowUpCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OutreachFollowUpCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OutreachFollowUp.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachFollowUpAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OutreachFollowUpAggregateArgs>(args: Subset<T, OutreachFollowUpAggregateArgs>): Prisma.PrismaPromise<GetOutreachFollowUpAggregateType<T>>

    /**
     * Group by OutreachFollowUp.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachFollowUpGroupByArgs} args - Group by arguments.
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
      T extends OutreachFollowUpGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OutreachFollowUpGroupByArgs['orderBy'] }
        : { orderBy?: OutreachFollowUpGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OutreachFollowUpGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOutreachFollowUpGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OutreachFollowUp model
   */
  readonly fields: OutreachFollowUpFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OutreachFollowUp.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OutreachFollowUpClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    outreachDraft<T extends OutreachDraftDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OutreachDraftDefaultArgs<ExtArgs>>): Prisma__OutreachDraftClient<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the OutreachFollowUp model
   */
  interface OutreachFollowUpFieldRefs {
    readonly id: FieldRef<"OutreachFollowUp", 'String'>
    readonly outreachDraftId: FieldRef<"OutreachFollowUp", 'String'>
    readonly stepNumber: FieldRef<"OutreachFollowUp", 'Int'>
    readonly subject: FieldRef<"OutreachFollowUp", 'String'>
    readonly body: FieldRef<"OutreachFollowUp", 'String'>
    readonly status: FieldRef<"OutreachFollowUp", 'OutreachDraftStatus'>
    readonly scheduledAt: FieldRef<"OutreachFollowUp", 'DateTime'>
    readonly sentAt: FieldRef<"OutreachFollowUp", 'DateTime'>
    readonly messageId: FieldRef<"OutreachFollowUp", 'String'>
    readonly errorMessage: FieldRef<"OutreachFollowUp", 'String'>
    readonly createdAt: FieldRef<"OutreachFollowUp", 'DateTime'>
    readonly updatedAt: FieldRef<"OutreachFollowUp", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OutreachFollowUp findUnique
   */
  export type OutreachFollowUpFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpInclude<ExtArgs> | null
    /**
     * Filter, which OutreachFollowUp to fetch.
     */
    where: OutreachFollowUpWhereUniqueInput
  }

  /**
   * OutreachFollowUp findUniqueOrThrow
   */
  export type OutreachFollowUpFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpInclude<ExtArgs> | null
    /**
     * Filter, which OutreachFollowUp to fetch.
     */
    where: OutreachFollowUpWhereUniqueInput
  }

  /**
   * OutreachFollowUp findFirst
   */
  export type OutreachFollowUpFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpInclude<ExtArgs> | null
    /**
     * Filter, which OutreachFollowUp to fetch.
     */
    where?: OutreachFollowUpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachFollowUps to fetch.
     */
    orderBy?: OutreachFollowUpOrderByWithRelationInput | OutreachFollowUpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutreachFollowUps.
     */
    cursor?: OutreachFollowUpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachFollowUps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachFollowUps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutreachFollowUps.
     */
    distinct?: OutreachFollowUpScalarFieldEnum | OutreachFollowUpScalarFieldEnum[]
  }

  /**
   * OutreachFollowUp findFirstOrThrow
   */
  export type OutreachFollowUpFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpInclude<ExtArgs> | null
    /**
     * Filter, which OutreachFollowUp to fetch.
     */
    where?: OutreachFollowUpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachFollowUps to fetch.
     */
    orderBy?: OutreachFollowUpOrderByWithRelationInput | OutreachFollowUpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutreachFollowUps.
     */
    cursor?: OutreachFollowUpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachFollowUps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachFollowUps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutreachFollowUps.
     */
    distinct?: OutreachFollowUpScalarFieldEnum | OutreachFollowUpScalarFieldEnum[]
  }

  /**
   * OutreachFollowUp findMany
   */
  export type OutreachFollowUpFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpInclude<ExtArgs> | null
    /**
     * Filter, which OutreachFollowUps to fetch.
     */
    where?: OutreachFollowUpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachFollowUps to fetch.
     */
    orderBy?: OutreachFollowUpOrderByWithRelationInput | OutreachFollowUpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OutreachFollowUps.
     */
    cursor?: OutreachFollowUpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachFollowUps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachFollowUps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutreachFollowUps.
     */
    distinct?: OutreachFollowUpScalarFieldEnum | OutreachFollowUpScalarFieldEnum[]
  }

  /**
   * OutreachFollowUp create
   */
  export type OutreachFollowUpCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpInclude<ExtArgs> | null
    /**
     * The data needed to create a OutreachFollowUp.
     */
    data: XOR<OutreachFollowUpCreateInput, OutreachFollowUpUncheckedCreateInput>
  }

  /**
   * OutreachFollowUp createMany
   */
  export type OutreachFollowUpCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OutreachFollowUps.
     */
    data: OutreachFollowUpCreateManyInput | OutreachFollowUpCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutreachFollowUp createManyAndReturn
   */
  export type OutreachFollowUpCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * The data used to create many OutreachFollowUps.
     */
    data: OutreachFollowUpCreateManyInput | OutreachFollowUpCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OutreachFollowUp update
   */
  export type OutreachFollowUpUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpInclude<ExtArgs> | null
    /**
     * The data needed to update a OutreachFollowUp.
     */
    data: XOR<OutreachFollowUpUpdateInput, OutreachFollowUpUncheckedUpdateInput>
    /**
     * Choose, which OutreachFollowUp to update.
     */
    where: OutreachFollowUpWhereUniqueInput
  }

  /**
   * OutreachFollowUp updateMany
   */
  export type OutreachFollowUpUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OutreachFollowUps.
     */
    data: XOR<OutreachFollowUpUpdateManyMutationInput, OutreachFollowUpUncheckedUpdateManyInput>
    /**
     * Filter which OutreachFollowUps to update
     */
    where?: OutreachFollowUpWhereInput
    /**
     * Limit how many OutreachFollowUps to update.
     */
    limit?: number
  }

  /**
   * OutreachFollowUp updateManyAndReturn
   */
  export type OutreachFollowUpUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * The data used to update OutreachFollowUps.
     */
    data: XOR<OutreachFollowUpUpdateManyMutationInput, OutreachFollowUpUncheckedUpdateManyInput>
    /**
     * Filter which OutreachFollowUps to update
     */
    where?: OutreachFollowUpWhereInput
    /**
     * Limit how many OutreachFollowUps to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * OutreachFollowUp upsert
   */
  export type OutreachFollowUpUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpInclude<ExtArgs> | null
    /**
     * The filter to search for the OutreachFollowUp to update in case it exists.
     */
    where: OutreachFollowUpWhereUniqueInput
    /**
     * In case the OutreachFollowUp found by the `where` argument doesn't exist, create a new OutreachFollowUp with this data.
     */
    create: XOR<OutreachFollowUpCreateInput, OutreachFollowUpUncheckedCreateInput>
    /**
     * In case the OutreachFollowUp was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OutreachFollowUpUpdateInput, OutreachFollowUpUncheckedUpdateInput>
  }

  /**
   * OutreachFollowUp delete
   */
  export type OutreachFollowUpDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpInclude<ExtArgs> | null
    /**
     * Filter which OutreachFollowUp to delete.
     */
    where: OutreachFollowUpWhereUniqueInput
  }

  /**
   * OutreachFollowUp deleteMany
   */
  export type OutreachFollowUpDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutreachFollowUps to delete
     */
    where?: OutreachFollowUpWhereInput
    /**
     * Limit how many OutreachFollowUps to delete.
     */
    limit?: number
  }

  /**
   * OutreachFollowUp without action
   */
  export type OutreachFollowUpDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachFollowUp
     */
    select?: OutreachFollowUpSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachFollowUp
     */
    omit?: OutreachFollowUpOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachFollowUpInclude<ExtArgs> | null
  }


  /**
   * Model OutreachReply
   */

  export type AggregateOutreachReply = {
    _count: OutreachReplyCountAggregateOutputType | null
    _min: OutreachReplyMinAggregateOutputType | null
    _max: OutreachReplyMaxAggregateOutputType | null
  }

  export type OutreachReplyMinAggregateOutputType = {
    id: string | null
    outreachDraftId: string | null
    fromEmail: string | null
    subject: string | null
    bodyText: string | null
    messageId: string | null
    inReplyTo: string | null
    receivedAt: Date | null
    createdAt: Date | null
  }

  export type OutreachReplyMaxAggregateOutputType = {
    id: string | null
    outreachDraftId: string | null
    fromEmail: string | null
    subject: string | null
    bodyText: string | null
    messageId: string | null
    inReplyTo: string | null
    receivedAt: Date | null
    createdAt: Date | null
  }

  export type OutreachReplyCountAggregateOutputType = {
    id: number
    outreachDraftId: number
    fromEmail: number
    subject: number
    bodyText: number
    messageId: number
    inReplyTo: number
    receivedAt: number
    createdAt: number
    _all: number
  }


  export type OutreachReplyMinAggregateInputType = {
    id?: true
    outreachDraftId?: true
    fromEmail?: true
    subject?: true
    bodyText?: true
    messageId?: true
    inReplyTo?: true
    receivedAt?: true
    createdAt?: true
  }

  export type OutreachReplyMaxAggregateInputType = {
    id?: true
    outreachDraftId?: true
    fromEmail?: true
    subject?: true
    bodyText?: true
    messageId?: true
    inReplyTo?: true
    receivedAt?: true
    createdAt?: true
  }

  export type OutreachReplyCountAggregateInputType = {
    id?: true
    outreachDraftId?: true
    fromEmail?: true
    subject?: true
    bodyText?: true
    messageId?: true
    inReplyTo?: true
    receivedAt?: true
    createdAt?: true
    _all?: true
  }

  export type OutreachReplyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutreachReply to aggregate.
     */
    where?: OutreachReplyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachReplies to fetch.
     */
    orderBy?: OutreachReplyOrderByWithRelationInput | OutreachReplyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OutreachReplyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachReplies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachReplies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OutreachReplies
    **/
    _count?: true | OutreachReplyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OutreachReplyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OutreachReplyMaxAggregateInputType
  }

  export type GetOutreachReplyAggregateType<T extends OutreachReplyAggregateArgs> = {
        [P in keyof T & keyof AggregateOutreachReply]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOutreachReply[P]>
      : GetScalarType<T[P], AggregateOutreachReply[P]>
  }




  export type OutreachReplyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutreachReplyWhereInput
    orderBy?: OutreachReplyOrderByWithAggregationInput | OutreachReplyOrderByWithAggregationInput[]
    by: OutreachReplyScalarFieldEnum[] | OutreachReplyScalarFieldEnum
    having?: OutreachReplyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OutreachReplyCountAggregateInputType | true
    _min?: OutreachReplyMinAggregateInputType
    _max?: OutreachReplyMaxAggregateInputType
  }

  export type OutreachReplyGroupByOutputType = {
    id: string
    outreachDraftId: string
    fromEmail: string
    subject: string | null
    bodyText: string
    messageId: string
    inReplyTo: string | null
    receivedAt: Date
    createdAt: Date
    _count: OutreachReplyCountAggregateOutputType | null
    _min: OutreachReplyMinAggregateOutputType | null
    _max: OutreachReplyMaxAggregateOutputType | null
  }

  type GetOutreachReplyGroupByPayload<T extends OutreachReplyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OutreachReplyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OutreachReplyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OutreachReplyGroupByOutputType[P]>
            : GetScalarType<T[P], OutreachReplyGroupByOutputType[P]>
        }
      >
    >


  export type OutreachReplySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    outreachDraftId?: boolean
    fromEmail?: boolean
    subject?: boolean
    bodyText?: boolean
    messageId?: boolean
    inReplyTo?: boolean
    receivedAt?: boolean
    createdAt?: boolean
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["outreachReply"]>

  export type OutreachReplySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    outreachDraftId?: boolean
    fromEmail?: boolean
    subject?: boolean
    bodyText?: boolean
    messageId?: boolean
    inReplyTo?: boolean
    receivedAt?: boolean
    createdAt?: boolean
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["outreachReply"]>

  export type OutreachReplySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    outreachDraftId?: boolean
    fromEmail?: boolean
    subject?: boolean
    bodyText?: boolean
    messageId?: boolean
    inReplyTo?: boolean
    receivedAt?: boolean
    createdAt?: boolean
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["outreachReply"]>

  export type OutreachReplySelectScalar = {
    id?: boolean
    outreachDraftId?: boolean
    fromEmail?: boolean
    subject?: boolean
    bodyText?: boolean
    messageId?: boolean
    inReplyTo?: boolean
    receivedAt?: boolean
    createdAt?: boolean
  }

  export type OutreachReplyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "outreachDraftId" | "fromEmail" | "subject" | "bodyText" | "messageId" | "inReplyTo" | "receivedAt" | "createdAt", ExtArgs["result"]["outreachReply"]>
  export type OutreachReplyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }
  export type OutreachReplyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }
  export type OutreachReplyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    outreachDraft?: boolean | OutreachDraftDefaultArgs<ExtArgs>
  }

  export type $OutreachReplyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OutreachReply"
    objects: {
      outreachDraft: Prisma.$OutreachDraftPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      outreachDraftId: string
      fromEmail: string
      subject: string | null
      bodyText: string
      messageId: string
      inReplyTo: string | null
      receivedAt: Date
      createdAt: Date
    }, ExtArgs["result"]["outreachReply"]>
    composites: {}
  }

  type OutreachReplyGetPayload<S extends boolean | null | undefined | OutreachReplyDefaultArgs> = $Result.GetResult<Prisma.$OutreachReplyPayload, S>

  type OutreachReplyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OutreachReplyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OutreachReplyCountAggregateInputType | true
    }

  export interface OutreachReplyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OutreachReply'], meta: { name: 'OutreachReply' } }
    /**
     * Find zero or one OutreachReply that matches the filter.
     * @param {OutreachReplyFindUniqueArgs} args - Arguments to find a OutreachReply
     * @example
     * // Get one OutreachReply
     * const outreachReply = await prisma.outreachReply.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OutreachReplyFindUniqueArgs>(args: SelectSubset<T, OutreachReplyFindUniqueArgs<ExtArgs>>): Prisma__OutreachReplyClient<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OutreachReply that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OutreachReplyFindUniqueOrThrowArgs} args - Arguments to find a OutreachReply
     * @example
     * // Get one OutreachReply
     * const outreachReply = await prisma.outreachReply.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OutreachReplyFindUniqueOrThrowArgs>(args: SelectSubset<T, OutreachReplyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OutreachReplyClient<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OutreachReply that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachReplyFindFirstArgs} args - Arguments to find a OutreachReply
     * @example
     * // Get one OutreachReply
     * const outreachReply = await prisma.outreachReply.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OutreachReplyFindFirstArgs>(args?: SelectSubset<T, OutreachReplyFindFirstArgs<ExtArgs>>): Prisma__OutreachReplyClient<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OutreachReply that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachReplyFindFirstOrThrowArgs} args - Arguments to find a OutreachReply
     * @example
     * // Get one OutreachReply
     * const outreachReply = await prisma.outreachReply.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OutreachReplyFindFirstOrThrowArgs>(args?: SelectSubset<T, OutreachReplyFindFirstOrThrowArgs<ExtArgs>>): Prisma__OutreachReplyClient<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OutreachReplies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachReplyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OutreachReplies
     * const outreachReplies = await prisma.outreachReply.findMany()
     * 
     * // Get first 10 OutreachReplies
     * const outreachReplies = await prisma.outreachReply.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const outreachReplyWithIdOnly = await prisma.outreachReply.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OutreachReplyFindManyArgs>(args?: SelectSubset<T, OutreachReplyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OutreachReply.
     * @param {OutreachReplyCreateArgs} args - Arguments to create a OutreachReply.
     * @example
     * // Create one OutreachReply
     * const OutreachReply = await prisma.outreachReply.create({
     *   data: {
     *     // ... data to create a OutreachReply
     *   }
     * })
     * 
     */
    create<T extends OutreachReplyCreateArgs>(args: SelectSubset<T, OutreachReplyCreateArgs<ExtArgs>>): Prisma__OutreachReplyClient<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OutreachReplies.
     * @param {OutreachReplyCreateManyArgs} args - Arguments to create many OutreachReplies.
     * @example
     * // Create many OutreachReplies
     * const outreachReply = await prisma.outreachReply.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OutreachReplyCreateManyArgs>(args?: SelectSubset<T, OutreachReplyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OutreachReplies and returns the data saved in the database.
     * @param {OutreachReplyCreateManyAndReturnArgs} args - Arguments to create many OutreachReplies.
     * @example
     * // Create many OutreachReplies
     * const outreachReply = await prisma.outreachReply.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OutreachReplies and only return the `id`
     * const outreachReplyWithIdOnly = await prisma.outreachReply.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OutreachReplyCreateManyAndReturnArgs>(args?: SelectSubset<T, OutreachReplyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OutreachReply.
     * @param {OutreachReplyDeleteArgs} args - Arguments to delete one OutreachReply.
     * @example
     * // Delete one OutreachReply
     * const OutreachReply = await prisma.outreachReply.delete({
     *   where: {
     *     // ... filter to delete one OutreachReply
     *   }
     * })
     * 
     */
    delete<T extends OutreachReplyDeleteArgs>(args: SelectSubset<T, OutreachReplyDeleteArgs<ExtArgs>>): Prisma__OutreachReplyClient<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OutreachReply.
     * @param {OutreachReplyUpdateArgs} args - Arguments to update one OutreachReply.
     * @example
     * // Update one OutreachReply
     * const outreachReply = await prisma.outreachReply.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OutreachReplyUpdateArgs>(args: SelectSubset<T, OutreachReplyUpdateArgs<ExtArgs>>): Prisma__OutreachReplyClient<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OutreachReplies.
     * @param {OutreachReplyDeleteManyArgs} args - Arguments to filter OutreachReplies to delete.
     * @example
     * // Delete a few OutreachReplies
     * const { count } = await prisma.outreachReply.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OutreachReplyDeleteManyArgs>(args?: SelectSubset<T, OutreachReplyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutreachReplies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachReplyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OutreachReplies
     * const outreachReply = await prisma.outreachReply.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OutreachReplyUpdateManyArgs>(args: SelectSubset<T, OutreachReplyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutreachReplies and returns the data updated in the database.
     * @param {OutreachReplyUpdateManyAndReturnArgs} args - Arguments to update many OutreachReplies.
     * @example
     * // Update many OutreachReplies
     * const outreachReply = await prisma.outreachReply.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OutreachReplies and only return the `id`
     * const outreachReplyWithIdOnly = await prisma.outreachReply.updateManyAndReturn({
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
    updateManyAndReturn<T extends OutreachReplyUpdateManyAndReturnArgs>(args: SelectSubset<T, OutreachReplyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OutreachReply.
     * @param {OutreachReplyUpsertArgs} args - Arguments to update or create a OutreachReply.
     * @example
     * // Update or create a OutreachReply
     * const outreachReply = await prisma.outreachReply.upsert({
     *   create: {
     *     // ... data to create a OutreachReply
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OutreachReply we want to update
     *   }
     * })
     */
    upsert<T extends OutreachReplyUpsertArgs>(args: SelectSubset<T, OutreachReplyUpsertArgs<ExtArgs>>): Prisma__OutreachReplyClient<$Result.GetResult<Prisma.$OutreachReplyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OutreachReplies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachReplyCountArgs} args - Arguments to filter OutreachReplies to count.
     * @example
     * // Count the number of OutreachReplies
     * const count = await prisma.outreachReply.count({
     *   where: {
     *     // ... the filter for the OutreachReplies we want to count
     *   }
     * })
    **/
    count<T extends OutreachReplyCountArgs>(
      args?: Subset<T, OutreachReplyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OutreachReplyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OutreachReply.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachReplyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OutreachReplyAggregateArgs>(args: Subset<T, OutreachReplyAggregateArgs>): Prisma.PrismaPromise<GetOutreachReplyAggregateType<T>>

    /**
     * Group by OutreachReply.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutreachReplyGroupByArgs} args - Group by arguments.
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
      T extends OutreachReplyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OutreachReplyGroupByArgs['orderBy'] }
        : { orderBy?: OutreachReplyGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OutreachReplyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOutreachReplyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OutreachReply model
   */
  readonly fields: OutreachReplyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OutreachReply.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OutreachReplyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    outreachDraft<T extends OutreachDraftDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OutreachDraftDefaultArgs<ExtArgs>>): Prisma__OutreachDraftClient<$Result.GetResult<Prisma.$OutreachDraftPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the OutreachReply model
   */
  interface OutreachReplyFieldRefs {
    readonly id: FieldRef<"OutreachReply", 'String'>
    readonly outreachDraftId: FieldRef<"OutreachReply", 'String'>
    readonly fromEmail: FieldRef<"OutreachReply", 'String'>
    readonly subject: FieldRef<"OutreachReply", 'String'>
    readonly bodyText: FieldRef<"OutreachReply", 'String'>
    readonly messageId: FieldRef<"OutreachReply", 'String'>
    readonly inReplyTo: FieldRef<"OutreachReply", 'String'>
    readonly receivedAt: FieldRef<"OutreachReply", 'DateTime'>
    readonly createdAt: FieldRef<"OutreachReply", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OutreachReply findUnique
   */
  export type OutreachReplyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyInclude<ExtArgs> | null
    /**
     * Filter, which OutreachReply to fetch.
     */
    where: OutreachReplyWhereUniqueInput
  }

  /**
   * OutreachReply findUniqueOrThrow
   */
  export type OutreachReplyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyInclude<ExtArgs> | null
    /**
     * Filter, which OutreachReply to fetch.
     */
    where: OutreachReplyWhereUniqueInput
  }

  /**
   * OutreachReply findFirst
   */
  export type OutreachReplyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyInclude<ExtArgs> | null
    /**
     * Filter, which OutreachReply to fetch.
     */
    where?: OutreachReplyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachReplies to fetch.
     */
    orderBy?: OutreachReplyOrderByWithRelationInput | OutreachReplyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutreachReplies.
     */
    cursor?: OutreachReplyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachReplies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachReplies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutreachReplies.
     */
    distinct?: OutreachReplyScalarFieldEnum | OutreachReplyScalarFieldEnum[]
  }

  /**
   * OutreachReply findFirstOrThrow
   */
  export type OutreachReplyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyInclude<ExtArgs> | null
    /**
     * Filter, which OutreachReply to fetch.
     */
    where?: OutreachReplyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachReplies to fetch.
     */
    orderBy?: OutreachReplyOrderByWithRelationInput | OutreachReplyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutreachReplies.
     */
    cursor?: OutreachReplyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachReplies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachReplies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutreachReplies.
     */
    distinct?: OutreachReplyScalarFieldEnum | OutreachReplyScalarFieldEnum[]
  }

  /**
   * OutreachReply findMany
   */
  export type OutreachReplyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyInclude<ExtArgs> | null
    /**
     * Filter, which OutreachReplies to fetch.
     */
    where?: OutreachReplyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutreachReplies to fetch.
     */
    orderBy?: OutreachReplyOrderByWithRelationInput | OutreachReplyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OutreachReplies.
     */
    cursor?: OutreachReplyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutreachReplies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutreachReplies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutreachReplies.
     */
    distinct?: OutreachReplyScalarFieldEnum | OutreachReplyScalarFieldEnum[]
  }

  /**
   * OutreachReply create
   */
  export type OutreachReplyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyInclude<ExtArgs> | null
    /**
     * The data needed to create a OutreachReply.
     */
    data: XOR<OutreachReplyCreateInput, OutreachReplyUncheckedCreateInput>
  }

  /**
   * OutreachReply createMany
   */
  export type OutreachReplyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OutreachReplies.
     */
    data: OutreachReplyCreateManyInput | OutreachReplyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutreachReply createManyAndReturn
   */
  export type OutreachReplyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * The data used to create many OutreachReplies.
     */
    data: OutreachReplyCreateManyInput | OutreachReplyCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OutreachReply update
   */
  export type OutreachReplyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyInclude<ExtArgs> | null
    /**
     * The data needed to update a OutreachReply.
     */
    data: XOR<OutreachReplyUpdateInput, OutreachReplyUncheckedUpdateInput>
    /**
     * Choose, which OutreachReply to update.
     */
    where: OutreachReplyWhereUniqueInput
  }

  /**
   * OutreachReply updateMany
   */
  export type OutreachReplyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OutreachReplies.
     */
    data: XOR<OutreachReplyUpdateManyMutationInput, OutreachReplyUncheckedUpdateManyInput>
    /**
     * Filter which OutreachReplies to update
     */
    where?: OutreachReplyWhereInput
    /**
     * Limit how many OutreachReplies to update.
     */
    limit?: number
  }

  /**
   * OutreachReply updateManyAndReturn
   */
  export type OutreachReplyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * The data used to update OutreachReplies.
     */
    data: XOR<OutreachReplyUpdateManyMutationInput, OutreachReplyUncheckedUpdateManyInput>
    /**
     * Filter which OutreachReplies to update
     */
    where?: OutreachReplyWhereInput
    /**
     * Limit how many OutreachReplies to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * OutreachReply upsert
   */
  export type OutreachReplyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyInclude<ExtArgs> | null
    /**
     * The filter to search for the OutreachReply to update in case it exists.
     */
    where: OutreachReplyWhereUniqueInput
    /**
     * In case the OutreachReply found by the `where` argument doesn't exist, create a new OutreachReply with this data.
     */
    create: XOR<OutreachReplyCreateInput, OutreachReplyUncheckedCreateInput>
    /**
     * In case the OutreachReply was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OutreachReplyUpdateInput, OutreachReplyUncheckedUpdateInput>
  }

  /**
   * OutreachReply delete
   */
  export type OutreachReplyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyInclude<ExtArgs> | null
    /**
     * Filter which OutreachReply to delete.
     */
    where: OutreachReplyWhereUniqueInput
  }

  /**
   * OutreachReply deleteMany
   */
  export type OutreachReplyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutreachReplies to delete
     */
    where?: OutreachReplyWhereInput
    /**
     * Limit how many OutreachReplies to delete.
     */
    limit?: number
  }

  /**
   * OutreachReply without action
   */
  export type OutreachReplyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutreachReply
     */
    select?: OutreachReplySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutreachReply
     */
    omit?: OutreachReplyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OutreachReplyInclude<ExtArgs> | null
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


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    passwordHash: 'passwordHash',
    name: 'name',
    avatarUrl: 'avatarUrl',
    role: 'role',
    status: 'status',
    isEmailVerified: 'isEmailVerified',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const OrganizationScalarFieldEnum: {
    id: 'id',
    name: 'name',
    slug: 'slug',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OrganizationScalarFieldEnum = (typeof OrganizationScalarFieldEnum)[keyof typeof OrganizationScalarFieldEnum]


  export const OrganizationMemberScalarFieldEnum: {
    id: 'id',
    organizationId: 'organizationId',
    userId: 'userId',
    role: 'role',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OrganizationMemberScalarFieldEnum = (typeof OrganizationMemberScalarFieldEnum)[keyof typeof OrganizationMemberScalarFieldEnum]


  export const RefreshTokenScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    tokenHash: 'tokenHash',
    familyId: 'familyId',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt',
    revokedAt: 'revokedAt'
  };

  export type RefreshTokenScalarFieldEnum = (typeof RefreshTokenScalarFieldEnum)[keyof typeof RefreshTokenScalarFieldEnum]


  export const DiscoveryCampaignScalarFieldEnum: {
    id: 'id',
    organizationId: 'organizationId',
    createdById: 'createdById',
    name: 'name',
    query: 'query',
    location: 'location',
    niche: 'niche',
    maxResults: 'maxResults',
    resultsCount: 'resultsCount',
    errorMessage: 'errorMessage',
    startedAt: 'startedAt',
    completedAt: 'completedAt',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DiscoveryCampaignScalarFieldEnum = (typeof DiscoveryCampaignScalarFieldEnum)[keyof typeof DiscoveryCampaignScalarFieldEnum]


  export const DiscoveredListingScalarFieldEnum: {
    id: 'id',
    organizationId: 'organizationId',
    campaignId: 'campaignId',
    businessName: 'businessName',
    websiteUrl: 'websiteUrl',
    normalizedDomain: 'normalizedDomain',
    sourceType: 'sourceType',
    sourceName: 'sourceName',
    directoryUrl: 'directoryUrl',
    email: 'email',
    phone: 'phone',
    address: 'address',
    rating: 'rating',
    reviewCount: 'reviewCount',
    rawPayload: 'rawPayload',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DiscoveredListingScalarFieldEnum = (typeof DiscoveredListingScalarFieldEnum)[keyof typeof DiscoveredListingScalarFieldEnum]


  export const UserEmailConfigurationScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    fromName: 'fromName',
    fromEmail: 'fromEmail',
    replyToEmail: 'replyToEmail',
    host: 'host',
    port: 'port',
    secure: 'secure',
    username: 'username',
    encryptedSecret: 'encryptedSecret',
    isVerified: 'isVerified',
    lastVerifiedAt: 'lastVerifiedAt',
    dailySendLimit: 'dailySendLimit',
    imapHost: 'imapHost',
    imapPort: 'imapPort',
    imapSecure: 'imapSecure',
    lastReplySyncAt: 'lastReplySyncAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserEmailConfigurationScalarFieldEnum = (typeof UserEmailConfigurationScalarFieldEnum)[keyof typeof UserEmailConfigurationScalarFieldEnum]


  export const OutreachDraftScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    discoveredListingId: 'discoveredListingId',
    recipientEmail: 'recipientEmail',
    recipientName: 'recipientName',
    subject: 'subject',
    body: 'body',
    auditSummary: 'auditSummary',
    status: 'status',
    sentAt: 'sentAt',
    messageId: 'messageId',
    repliedAt: 'repliedAt',
    errorMessage: 'errorMessage',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OutreachDraftScalarFieldEnum = (typeof OutreachDraftScalarFieldEnum)[keyof typeof OutreachDraftScalarFieldEnum]


  export const OutreachFollowUpScalarFieldEnum: {
    id: 'id',
    outreachDraftId: 'outreachDraftId',
    stepNumber: 'stepNumber',
    subject: 'subject',
    body: 'body',
    status: 'status',
    scheduledAt: 'scheduledAt',
    sentAt: 'sentAt',
    messageId: 'messageId',
    errorMessage: 'errorMessage',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OutreachFollowUpScalarFieldEnum = (typeof OutreachFollowUpScalarFieldEnum)[keyof typeof OutreachFollowUpScalarFieldEnum]


  export const OutreachReplyScalarFieldEnum: {
    id: 'id',
    outreachDraftId: 'outreachDraftId',
    fromEmail: 'fromEmail',
    subject: 'subject',
    bodyText: 'bodyText',
    messageId: 'messageId',
    inReplyTo: 'inReplyTo',
    receivedAt: 'receivedAt',
    createdAt: 'createdAt'
  };

  export type OutreachReplyScalarFieldEnum = (typeof OutreachReplyScalarFieldEnum)[keyof typeof OutreachReplyScalarFieldEnum]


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
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'UserStatus'
   */
  export type EnumUserStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserStatus'>
    


  /**
   * Reference to a field of type 'UserStatus[]'
   */
  export type ListEnumUserStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserStatus[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'OrganizationStatus'
   */
  export type EnumOrganizationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrganizationStatus'>
    


  /**
   * Reference to a field of type 'OrganizationStatus[]'
   */
  export type ListEnumOrganizationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrganizationStatus[]'>
    


  /**
   * Reference to a field of type 'OrganizationRole'
   */
  export type EnumOrganizationRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrganizationRole'>
    


  /**
   * Reference to a field of type 'OrganizationRole[]'
   */
  export type ListEnumOrganizationRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrganizationRole[]'>
    


  /**
   * Reference to a field of type 'OrganizationMembershipStatus'
   */
  export type EnumOrganizationMembershipStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrganizationMembershipStatus'>
    


  /**
   * Reference to a field of type 'OrganizationMembershipStatus[]'
   */
  export type ListEnumOrganizationMembershipStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrganizationMembershipStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'CampaignStatus'
   */
  export type EnumCampaignStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CampaignStatus'>
    


  /**
   * Reference to a field of type 'CampaignStatus[]'
   */
  export type ListEnumCampaignStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CampaignStatus[]'>
    


  /**
   * Reference to a field of type 'DiscoverySourceType'
   */
  export type EnumDiscoverySourceTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DiscoverySourceType'>
    


  /**
   * Reference to a field of type 'DiscoverySourceType[]'
   */
  export type ListEnumDiscoverySourceTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DiscoverySourceType[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'OutreachDraftStatus'
   */
  export type EnumOutreachDraftStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OutreachDraftStatus'>
    


  /**
   * Reference to a field of type 'OutreachDraftStatus[]'
   */
  export type ListEnumOutreachDraftStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OutreachDraftStatus[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    avatarUrl?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    status?: EnumUserStatusFilter<"User"> | $Enums.UserStatus
    isEmailVerified?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    memberships?: OrganizationMemberListRelationFilter
    refreshTokens?: RefreshTokenListRelationFilter
    createdCampaigns?: DiscoveryCampaignListRelationFilter
    emailConfiguration?: XOR<UserEmailConfigurationNullableScalarRelationFilter, UserEmailConfigurationWhereInput> | null
    outreachDrafts?: OutreachDraftListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrderInput | SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    role?: SortOrder
    status?: SortOrder
    isEmailVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    memberships?: OrganizationMemberOrderByRelationAggregateInput
    refreshTokens?: RefreshTokenOrderByRelationAggregateInput
    createdCampaigns?: DiscoveryCampaignOrderByRelationAggregateInput
    emailConfiguration?: UserEmailConfigurationOrderByWithRelationInput
    outreachDrafts?: OutreachDraftOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    passwordHash?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    avatarUrl?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    status?: EnumUserStatusFilter<"User"> | $Enums.UserStatus
    isEmailVerified?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    memberships?: OrganizationMemberListRelationFilter
    refreshTokens?: RefreshTokenListRelationFilter
    createdCampaigns?: DiscoveryCampaignListRelationFilter
    emailConfiguration?: XOR<UserEmailConfigurationNullableScalarRelationFilter, UserEmailConfigurationWhereInput> | null
    outreachDrafts?: OutreachDraftListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrderInput | SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    role?: SortOrder
    status?: SortOrder
    isEmailVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringWithAggregatesFilter<"User"> | string
    name?: StringNullableWithAggregatesFilter<"User"> | string | null
    avatarUrl?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole
    status?: EnumUserStatusWithAggregatesFilter<"User"> | $Enums.UserStatus
    isEmailVerified?: BoolWithAggregatesFilter<"User"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type OrganizationWhereInput = {
    AND?: OrganizationWhereInput | OrganizationWhereInput[]
    OR?: OrganizationWhereInput[]
    NOT?: OrganizationWhereInput | OrganizationWhereInput[]
    id?: StringFilter<"Organization"> | string
    name?: StringFilter<"Organization"> | string
    slug?: StringFilter<"Organization"> | string
    status?: EnumOrganizationStatusFilter<"Organization"> | $Enums.OrganizationStatus
    createdAt?: DateTimeFilter<"Organization"> | Date | string
    updatedAt?: DateTimeFilter<"Organization"> | Date | string
    members?: OrganizationMemberListRelationFilter
    discoveryCampaigns?: DiscoveryCampaignListRelationFilter
    discoveredListings?: DiscoveredListingListRelationFilter
  }

  export type OrganizationOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    members?: OrganizationMemberOrderByRelationAggregateInput
    discoveryCampaigns?: DiscoveryCampaignOrderByRelationAggregateInput
    discoveredListings?: DiscoveredListingOrderByRelationAggregateInput
  }

  export type OrganizationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: OrganizationWhereInput | OrganizationWhereInput[]
    OR?: OrganizationWhereInput[]
    NOT?: OrganizationWhereInput | OrganizationWhereInput[]
    name?: StringFilter<"Organization"> | string
    status?: EnumOrganizationStatusFilter<"Organization"> | $Enums.OrganizationStatus
    createdAt?: DateTimeFilter<"Organization"> | Date | string
    updatedAt?: DateTimeFilter<"Organization"> | Date | string
    members?: OrganizationMemberListRelationFilter
    discoveryCampaigns?: DiscoveryCampaignListRelationFilter
    discoveredListings?: DiscoveredListingListRelationFilter
  }, "id" | "slug">

  export type OrganizationOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OrganizationCountOrderByAggregateInput
    _max?: OrganizationMaxOrderByAggregateInput
    _min?: OrganizationMinOrderByAggregateInput
  }

  export type OrganizationScalarWhereWithAggregatesInput = {
    AND?: OrganizationScalarWhereWithAggregatesInput | OrganizationScalarWhereWithAggregatesInput[]
    OR?: OrganizationScalarWhereWithAggregatesInput[]
    NOT?: OrganizationScalarWhereWithAggregatesInput | OrganizationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Organization"> | string
    name?: StringWithAggregatesFilter<"Organization"> | string
    slug?: StringWithAggregatesFilter<"Organization"> | string
    status?: EnumOrganizationStatusWithAggregatesFilter<"Organization"> | $Enums.OrganizationStatus
    createdAt?: DateTimeWithAggregatesFilter<"Organization"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Organization"> | Date | string
  }

  export type OrganizationMemberWhereInput = {
    AND?: OrganizationMemberWhereInput | OrganizationMemberWhereInput[]
    OR?: OrganizationMemberWhereInput[]
    NOT?: OrganizationMemberWhereInput | OrganizationMemberWhereInput[]
    id?: StringFilter<"OrganizationMember"> | string
    organizationId?: StringFilter<"OrganizationMember"> | string
    userId?: StringFilter<"OrganizationMember"> | string
    role?: EnumOrganizationRoleFilter<"OrganizationMember"> | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFilter<"OrganizationMember"> | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFilter<"OrganizationMember"> | Date | string
    updatedAt?: DateTimeFilter<"OrganizationMember"> | Date | string
    organization?: XOR<OrganizationScalarRelationFilter, OrganizationWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type OrganizationMemberOrderByWithRelationInput = {
    id?: SortOrder
    organizationId?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    organization?: OrganizationOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
  }

  export type OrganizationMemberWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    organizationId_userId?: OrganizationMemberOrganizationIdUserIdCompoundUniqueInput
    AND?: OrganizationMemberWhereInput | OrganizationMemberWhereInput[]
    OR?: OrganizationMemberWhereInput[]
    NOT?: OrganizationMemberWhereInput | OrganizationMemberWhereInput[]
    organizationId?: StringFilter<"OrganizationMember"> | string
    userId?: StringFilter<"OrganizationMember"> | string
    role?: EnumOrganizationRoleFilter<"OrganizationMember"> | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFilter<"OrganizationMember"> | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFilter<"OrganizationMember"> | Date | string
    updatedAt?: DateTimeFilter<"OrganizationMember"> | Date | string
    organization?: XOR<OrganizationScalarRelationFilter, OrganizationWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "organizationId_userId">

  export type OrganizationMemberOrderByWithAggregationInput = {
    id?: SortOrder
    organizationId?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OrganizationMemberCountOrderByAggregateInput
    _max?: OrganizationMemberMaxOrderByAggregateInput
    _min?: OrganizationMemberMinOrderByAggregateInput
  }

  export type OrganizationMemberScalarWhereWithAggregatesInput = {
    AND?: OrganizationMemberScalarWhereWithAggregatesInput | OrganizationMemberScalarWhereWithAggregatesInput[]
    OR?: OrganizationMemberScalarWhereWithAggregatesInput[]
    NOT?: OrganizationMemberScalarWhereWithAggregatesInput | OrganizationMemberScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OrganizationMember"> | string
    organizationId?: StringWithAggregatesFilter<"OrganizationMember"> | string
    userId?: StringWithAggregatesFilter<"OrganizationMember"> | string
    role?: EnumOrganizationRoleWithAggregatesFilter<"OrganizationMember"> | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusWithAggregatesFilter<"OrganizationMember"> | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeWithAggregatesFilter<"OrganizationMember"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"OrganizationMember"> | Date | string
  }

  export type RefreshTokenWhereInput = {
    AND?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    OR?: RefreshTokenWhereInput[]
    NOT?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    id?: StringFilter<"RefreshToken"> | string
    userId?: StringFilter<"RefreshToken"> | string
    tokenHash?: StringFilter<"RefreshToken"> | string
    familyId?: StringFilter<"RefreshToken"> | string
    expiresAt?: DateTimeFilter<"RefreshToken"> | Date | string
    createdAt?: DateTimeFilter<"RefreshToken"> | Date | string
    revokedAt?: DateTimeNullableFilter<"RefreshToken"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type RefreshTokenOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    tokenHash?: SortOrder
    familyId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    revokedAt?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type RefreshTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tokenHash?: string
    AND?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    OR?: RefreshTokenWhereInput[]
    NOT?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    userId?: StringFilter<"RefreshToken"> | string
    familyId?: StringFilter<"RefreshToken"> | string
    expiresAt?: DateTimeFilter<"RefreshToken"> | Date | string
    createdAt?: DateTimeFilter<"RefreshToken"> | Date | string
    revokedAt?: DateTimeNullableFilter<"RefreshToken"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "tokenHash">

  export type RefreshTokenOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    tokenHash?: SortOrder
    familyId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    revokedAt?: SortOrderInput | SortOrder
    _count?: RefreshTokenCountOrderByAggregateInput
    _max?: RefreshTokenMaxOrderByAggregateInput
    _min?: RefreshTokenMinOrderByAggregateInput
  }

  export type RefreshTokenScalarWhereWithAggregatesInput = {
    AND?: RefreshTokenScalarWhereWithAggregatesInput | RefreshTokenScalarWhereWithAggregatesInput[]
    OR?: RefreshTokenScalarWhereWithAggregatesInput[]
    NOT?: RefreshTokenScalarWhereWithAggregatesInput | RefreshTokenScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RefreshToken"> | string
    userId?: StringWithAggregatesFilter<"RefreshToken"> | string
    tokenHash?: StringWithAggregatesFilter<"RefreshToken"> | string
    familyId?: StringWithAggregatesFilter<"RefreshToken"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"RefreshToken"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"RefreshToken"> | Date | string
    revokedAt?: DateTimeNullableWithAggregatesFilter<"RefreshToken"> | Date | string | null
  }

  export type DiscoveryCampaignWhereInput = {
    AND?: DiscoveryCampaignWhereInput | DiscoveryCampaignWhereInput[]
    OR?: DiscoveryCampaignWhereInput[]
    NOT?: DiscoveryCampaignWhereInput | DiscoveryCampaignWhereInput[]
    id?: StringFilter<"DiscoveryCampaign"> | string
    organizationId?: StringFilter<"DiscoveryCampaign"> | string
    createdById?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    name?: StringFilter<"DiscoveryCampaign"> | string
    query?: StringFilter<"DiscoveryCampaign"> | string
    location?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    niche?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    maxResults?: IntFilter<"DiscoveryCampaign"> | number
    resultsCount?: IntFilter<"DiscoveryCampaign"> | number
    errorMessage?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    startedAt?: DateTimeNullableFilter<"DiscoveryCampaign"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"DiscoveryCampaign"> | Date | string | null
    status?: EnumCampaignStatusFilter<"DiscoveryCampaign"> | $Enums.CampaignStatus
    createdAt?: DateTimeFilter<"DiscoveryCampaign"> | Date | string
    updatedAt?: DateTimeFilter<"DiscoveryCampaign"> | Date | string
    organization?: XOR<OrganizationScalarRelationFilter, OrganizationWhereInput>
    createdBy?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    discoveredListings?: DiscoveredListingListRelationFilter
  }

  export type DiscoveryCampaignOrderByWithRelationInput = {
    id?: SortOrder
    organizationId?: SortOrder
    createdById?: SortOrderInput | SortOrder
    name?: SortOrder
    query?: SortOrder
    location?: SortOrderInput | SortOrder
    niche?: SortOrderInput | SortOrder
    maxResults?: SortOrder
    resultsCount?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    startedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    organization?: OrganizationOrderByWithRelationInput
    createdBy?: UserOrderByWithRelationInput
    discoveredListings?: DiscoveredListingOrderByRelationAggregateInput
  }

  export type DiscoveryCampaignWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DiscoveryCampaignWhereInput | DiscoveryCampaignWhereInput[]
    OR?: DiscoveryCampaignWhereInput[]
    NOT?: DiscoveryCampaignWhereInput | DiscoveryCampaignWhereInput[]
    organizationId?: StringFilter<"DiscoveryCampaign"> | string
    createdById?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    name?: StringFilter<"DiscoveryCampaign"> | string
    query?: StringFilter<"DiscoveryCampaign"> | string
    location?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    niche?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    maxResults?: IntFilter<"DiscoveryCampaign"> | number
    resultsCount?: IntFilter<"DiscoveryCampaign"> | number
    errorMessage?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    startedAt?: DateTimeNullableFilter<"DiscoveryCampaign"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"DiscoveryCampaign"> | Date | string | null
    status?: EnumCampaignStatusFilter<"DiscoveryCampaign"> | $Enums.CampaignStatus
    createdAt?: DateTimeFilter<"DiscoveryCampaign"> | Date | string
    updatedAt?: DateTimeFilter<"DiscoveryCampaign"> | Date | string
    organization?: XOR<OrganizationScalarRelationFilter, OrganizationWhereInput>
    createdBy?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    discoveredListings?: DiscoveredListingListRelationFilter
  }, "id">

  export type DiscoveryCampaignOrderByWithAggregationInput = {
    id?: SortOrder
    organizationId?: SortOrder
    createdById?: SortOrderInput | SortOrder
    name?: SortOrder
    query?: SortOrder
    location?: SortOrderInput | SortOrder
    niche?: SortOrderInput | SortOrder
    maxResults?: SortOrder
    resultsCount?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    startedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DiscoveryCampaignCountOrderByAggregateInput
    _avg?: DiscoveryCampaignAvgOrderByAggregateInput
    _max?: DiscoveryCampaignMaxOrderByAggregateInput
    _min?: DiscoveryCampaignMinOrderByAggregateInput
    _sum?: DiscoveryCampaignSumOrderByAggregateInput
  }

  export type DiscoveryCampaignScalarWhereWithAggregatesInput = {
    AND?: DiscoveryCampaignScalarWhereWithAggregatesInput | DiscoveryCampaignScalarWhereWithAggregatesInput[]
    OR?: DiscoveryCampaignScalarWhereWithAggregatesInput[]
    NOT?: DiscoveryCampaignScalarWhereWithAggregatesInput | DiscoveryCampaignScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DiscoveryCampaign"> | string
    organizationId?: StringWithAggregatesFilter<"DiscoveryCampaign"> | string
    createdById?: StringNullableWithAggregatesFilter<"DiscoveryCampaign"> | string | null
    name?: StringWithAggregatesFilter<"DiscoveryCampaign"> | string
    query?: StringWithAggregatesFilter<"DiscoveryCampaign"> | string
    location?: StringNullableWithAggregatesFilter<"DiscoveryCampaign"> | string | null
    niche?: StringNullableWithAggregatesFilter<"DiscoveryCampaign"> | string | null
    maxResults?: IntWithAggregatesFilter<"DiscoveryCampaign"> | number
    resultsCount?: IntWithAggregatesFilter<"DiscoveryCampaign"> | number
    errorMessage?: StringNullableWithAggregatesFilter<"DiscoveryCampaign"> | string | null
    startedAt?: DateTimeNullableWithAggregatesFilter<"DiscoveryCampaign"> | Date | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"DiscoveryCampaign"> | Date | string | null
    status?: EnumCampaignStatusWithAggregatesFilter<"DiscoveryCampaign"> | $Enums.CampaignStatus
    createdAt?: DateTimeWithAggregatesFilter<"DiscoveryCampaign"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DiscoveryCampaign"> | Date | string
  }

  export type DiscoveredListingWhereInput = {
    AND?: DiscoveredListingWhereInput | DiscoveredListingWhereInput[]
    OR?: DiscoveredListingWhereInput[]
    NOT?: DiscoveredListingWhereInput | DiscoveredListingWhereInput[]
    id?: StringFilter<"DiscoveredListing"> | string
    organizationId?: StringFilter<"DiscoveredListing"> | string
    campaignId?: StringFilter<"DiscoveredListing"> | string
    businessName?: StringFilter<"DiscoveredListing"> | string
    websiteUrl?: StringNullableFilter<"DiscoveredListing"> | string | null
    normalizedDomain?: StringNullableFilter<"DiscoveredListing"> | string | null
    sourceType?: EnumDiscoverySourceTypeFilter<"DiscoveredListing"> | $Enums.DiscoverySourceType
    sourceName?: StringNullableFilter<"DiscoveredListing"> | string | null
    directoryUrl?: StringNullableFilter<"DiscoveredListing"> | string | null
    email?: StringNullableFilter<"DiscoveredListing"> | string | null
    phone?: StringNullableFilter<"DiscoveredListing"> | string | null
    address?: StringNullableFilter<"DiscoveredListing"> | string | null
    rating?: FloatNullableFilter<"DiscoveredListing"> | number | null
    reviewCount?: IntNullableFilter<"DiscoveredListing"> | number | null
    rawPayload?: JsonNullableFilter<"DiscoveredListing">
    createdAt?: DateTimeFilter<"DiscoveredListing"> | Date | string
    updatedAt?: DateTimeFilter<"DiscoveredListing"> | Date | string
    organization?: XOR<OrganizationScalarRelationFilter, OrganizationWhereInput>
    campaign?: XOR<DiscoveryCampaignScalarRelationFilter, DiscoveryCampaignWhereInput>
    outreachDrafts?: OutreachDraftListRelationFilter
  }

  export type DiscoveredListingOrderByWithRelationInput = {
    id?: SortOrder
    organizationId?: SortOrder
    campaignId?: SortOrder
    businessName?: SortOrder
    websiteUrl?: SortOrderInput | SortOrder
    normalizedDomain?: SortOrderInput | SortOrder
    sourceType?: SortOrder
    sourceName?: SortOrderInput | SortOrder
    directoryUrl?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    rating?: SortOrderInput | SortOrder
    reviewCount?: SortOrderInput | SortOrder
    rawPayload?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    organization?: OrganizationOrderByWithRelationInput
    campaign?: DiscoveryCampaignOrderByWithRelationInput
    outreachDrafts?: OutreachDraftOrderByRelationAggregateInput
  }

  export type DiscoveredListingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DiscoveredListingWhereInput | DiscoveredListingWhereInput[]
    OR?: DiscoveredListingWhereInput[]
    NOT?: DiscoveredListingWhereInput | DiscoveredListingWhereInput[]
    organizationId?: StringFilter<"DiscoveredListing"> | string
    campaignId?: StringFilter<"DiscoveredListing"> | string
    businessName?: StringFilter<"DiscoveredListing"> | string
    websiteUrl?: StringNullableFilter<"DiscoveredListing"> | string | null
    normalizedDomain?: StringNullableFilter<"DiscoveredListing"> | string | null
    sourceType?: EnumDiscoverySourceTypeFilter<"DiscoveredListing"> | $Enums.DiscoverySourceType
    sourceName?: StringNullableFilter<"DiscoveredListing"> | string | null
    directoryUrl?: StringNullableFilter<"DiscoveredListing"> | string | null
    email?: StringNullableFilter<"DiscoveredListing"> | string | null
    phone?: StringNullableFilter<"DiscoveredListing"> | string | null
    address?: StringNullableFilter<"DiscoveredListing"> | string | null
    rating?: FloatNullableFilter<"DiscoveredListing"> | number | null
    reviewCount?: IntNullableFilter<"DiscoveredListing"> | number | null
    rawPayload?: JsonNullableFilter<"DiscoveredListing">
    createdAt?: DateTimeFilter<"DiscoveredListing"> | Date | string
    updatedAt?: DateTimeFilter<"DiscoveredListing"> | Date | string
    organization?: XOR<OrganizationScalarRelationFilter, OrganizationWhereInput>
    campaign?: XOR<DiscoveryCampaignScalarRelationFilter, DiscoveryCampaignWhereInput>
    outreachDrafts?: OutreachDraftListRelationFilter
  }, "id">

  export type DiscoveredListingOrderByWithAggregationInput = {
    id?: SortOrder
    organizationId?: SortOrder
    campaignId?: SortOrder
    businessName?: SortOrder
    websiteUrl?: SortOrderInput | SortOrder
    normalizedDomain?: SortOrderInput | SortOrder
    sourceType?: SortOrder
    sourceName?: SortOrderInput | SortOrder
    directoryUrl?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    rating?: SortOrderInput | SortOrder
    reviewCount?: SortOrderInput | SortOrder
    rawPayload?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DiscoveredListingCountOrderByAggregateInput
    _avg?: DiscoveredListingAvgOrderByAggregateInput
    _max?: DiscoveredListingMaxOrderByAggregateInput
    _min?: DiscoveredListingMinOrderByAggregateInput
    _sum?: DiscoveredListingSumOrderByAggregateInput
  }

  export type DiscoveredListingScalarWhereWithAggregatesInput = {
    AND?: DiscoveredListingScalarWhereWithAggregatesInput | DiscoveredListingScalarWhereWithAggregatesInput[]
    OR?: DiscoveredListingScalarWhereWithAggregatesInput[]
    NOT?: DiscoveredListingScalarWhereWithAggregatesInput | DiscoveredListingScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DiscoveredListing"> | string
    organizationId?: StringWithAggregatesFilter<"DiscoveredListing"> | string
    campaignId?: StringWithAggregatesFilter<"DiscoveredListing"> | string
    businessName?: StringWithAggregatesFilter<"DiscoveredListing"> | string
    websiteUrl?: StringNullableWithAggregatesFilter<"DiscoveredListing"> | string | null
    normalizedDomain?: StringNullableWithAggregatesFilter<"DiscoveredListing"> | string | null
    sourceType?: EnumDiscoverySourceTypeWithAggregatesFilter<"DiscoveredListing"> | $Enums.DiscoverySourceType
    sourceName?: StringNullableWithAggregatesFilter<"DiscoveredListing"> | string | null
    directoryUrl?: StringNullableWithAggregatesFilter<"DiscoveredListing"> | string | null
    email?: StringNullableWithAggregatesFilter<"DiscoveredListing"> | string | null
    phone?: StringNullableWithAggregatesFilter<"DiscoveredListing"> | string | null
    address?: StringNullableWithAggregatesFilter<"DiscoveredListing"> | string | null
    rating?: FloatNullableWithAggregatesFilter<"DiscoveredListing"> | number | null
    reviewCount?: IntNullableWithAggregatesFilter<"DiscoveredListing"> | number | null
    rawPayload?: JsonNullableWithAggregatesFilter<"DiscoveredListing">
    createdAt?: DateTimeWithAggregatesFilter<"DiscoveredListing"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DiscoveredListing"> | Date | string
  }

  export type UserEmailConfigurationWhereInput = {
    AND?: UserEmailConfigurationWhereInput | UserEmailConfigurationWhereInput[]
    OR?: UserEmailConfigurationWhereInput[]
    NOT?: UserEmailConfigurationWhereInput | UserEmailConfigurationWhereInput[]
    id?: StringFilter<"UserEmailConfiguration"> | string
    userId?: StringFilter<"UserEmailConfiguration"> | string
    fromName?: StringNullableFilter<"UserEmailConfiguration"> | string | null
    fromEmail?: StringFilter<"UserEmailConfiguration"> | string
    replyToEmail?: StringNullableFilter<"UserEmailConfiguration"> | string | null
    host?: StringFilter<"UserEmailConfiguration"> | string
    port?: IntFilter<"UserEmailConfiguration"> | number
    secure?: BoolFilter<"UserEmailConfiguration"> | boolean
    username?: StringFilter<"UserEmailConfiguration"> | string
    encryptedSecret?: StringFilter<"UserEmailConfiguration"> | string
    isVerified?: BoolFilter<"UserEmailConfiguration"> | boolean
    lastVerifiedAt?: DateTimeNullableFilter<"UserEmailConfiguration"> | Date | string | null
    dailySendLimit?: IntFilter<"UserEmailConfiguration"> | number
    imapHost?: StringNullableFilter<"UserEmailConfiguration"> | string | null
    imapPort?: IntNullableFilter<"UserEmailConfiguration"> | number | null
    imapSecure?: BoolFilter<"UserEmailConfiguration"> | boolean
    lastReplySyncAt?: DateTimeNullableFilter<"UserEmailConfiguration"> | Date | string | null
    createdAt?: DateTimeFilter<"UserEmailConfiguration"> | Date | string
    updatedAt?: DateTimeFilter<"UserEmailConfiguration"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type UserEmailConfigurationOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    fromName?: SortOrderInput | SortOrder
    fromEmail?: SortOrder
    replyToEmail?: SortOrderInput | SortOrder
    host?: SortOrder
    port?: SortOrder
    secure?: SortOrder
    username?: SortOrder
    encryptedSecret?: SortOrder
    isVerified?: SortOrder
    lastVerifiedAt?: SortOrderInput | SortOrder
    dailySendLimit?: SortOrder
    imapHost?: SortOrderInput | SortOrder
    imapPort?: SortOrderInput | SortOrder
    imapSecure?: SortOrder
    lastReplySyncAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type UserEmailConfigurationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId?: string
    AND?: UserEmailConfigurationWhereInput | UserEmailConfigurationWhereInput[]
    OR?: UserEmailConfigurationWhereInput[]
    NOT?: UserEmailConfigurationWhereInput | UserEmailConfigurationWhereInput[]
    fromName?: StringNullableFilter<"UserEmailConfiguration"> | string | null
    fromEmail?: StringFilter<"UserEmailConfiguration"> | string
    replyToEmail?: StringNullableFilter<"UserEmailConfiguration"> | string | null
    host?: StringFilter<"UserEmailConfiguration"> | string
    port?: IntFilter<"UserEmailConfiguration"> | number
    secure?: BoolFilter<"UserEmailConfiguration"> | boolean
    username?: StringFilter<"UserEmailConfiguration"> | string
    encryptedSecret?: StringFilter<"UserEmailConfiguration"> | string
    isVerified?: BoolFilter<"UserEmailConfiguration"> | boolean
    lastVerifiedAt?: DateTimeNullableFilter<"UserEmailConfiguration"> | Date | string | null
    dailySendLimit?: IntFilter<"UserEmailConfiguration"> | number
    imapHost?: StringNullableFilter<"UserEmailConfiguration"> | string | null
    imapPort?: IntNullableFilter<"UserEmailConfiguration"> | number | null
    imapSecure?: BoolFilter<"UserEmailConfiguration"> | boolean
    lastReplySyncAt?: DateTimeNullableFilter<"UserEmailConfiguration"> | Date | string | null
    createdAt?: DateTimeFilter<"UserEmailConfiguration"> | Date | string
    updatedAt?: DateTimeFilter<"UserEmailConfiguration"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "userId">

  export type UserEmailConfigurationOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    fromName?: SortOrderInput | SortOrder
    fromEmail?: SortOrder
    replyToEmail?: SortOrderInput | SortOrder
    host?: SortOrder
    port?: SortOrder
    secure?: SortOrder
    username?: SortOrder
    encryptedSecret?: SortOrder
    isVerified?: SortOrder
    lastVerifiedAt?: SortOrderInput | SortOrder
    dailySendLimit?: SortOrder
    imapHost?: SortOrderInput | SortOrder
    imapPort?: SortOrderInput | SortOrder
    imapSecure?: SortOrder
    lastReplySyncAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserEmailConfigurationCountOrderByAggregateInput
    _avg?: UserEmailConfigurationAvgOrderByAggregateInput
    _max?: UserEmailConfigurationMaxOrderByAggregateInput
    _min?: UserEmailConfigurationMinOrderByAggregateInput
    _sum?: UserEmailConfigurationSumOrderByAggregateInput
  }

  export type UserEmailConfigurationScalarWhereWithAggregatesInput = {
    AND?: UserEmailConfigurationScalarWhereWithAggregatesInput | UserEmailConfigurationScalarWhereWithAggregatesInput[]
    OR?: UserEmailConfigurationScalarWhereWithAggregatesInput[]
    NOT?: UserEmailConfigurationScalarWhereWithAggregatesInput | UserEmailConfigurationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"UserEmailConfiguration"> | string
    userId?: StringWithAggregatesFilter<"UserEmailConfiguration"> | string
    fromName?: StringNullableWithAggregatesFilter<"UserEmailConfiguration"> | string | null
    fromEmail?: StringWithAggregatesFilter<"UserEmailConfiguration"> | string
    replyToEmail?: StringNullableWithAggregatesFilter<"UserEmailConfiguration"> | string | null
    host?: StringWithAggregatesFilter<"UserEmailConfiguration"> | string
    port?: IntWithAggregatesFilter<"UserEmailConfiguration"> | number
    secure?: BoolWithAggregatesFilter<"UserEmailConfiguration"> | boolean
    username?: StringWithAggregatesFilter<"UserEmailConfiguration"> | string
    encryptedSecret?: StringWithAggregatesFilter<"UserEmailConfiguration"> | string
    isVerified?: BoolWithAggregatesFilter<"UserEmailConfiguration"> | boolean
    lastVerifiedAt?: DateTimeNullableWithAggregatesFilter<"UserEmailConfiguration"> | Date | string | null
    dailySendLimit?: IntWithAggregatesFilter<"UserEmailConfiguration"> | number
    imapHost?: StringNullableWithAggregatesFilter<"UserEmailConfiguration"> | string | null
    imapPort?: IntNullableWithAggregatesFilter<"UserEmailConfiguration"> | number | null
    imapSecure?: BoolWithAggregatesFilter<"UserEmailConfiguration"> | boolean
    lastReplySyncAt?: DateTimeNullableWithAggregatesFilter<"UserEmailConfiguration"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"UserEmailConfiguration"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"UserEmailConfiguration"> | Date | string
  }

  export type OutreachDraftWhereInput = {
    AND?: OutreachDraftWhereInput | OutreachDraftWhereInput[]
    OR?: OutreachDraftWhereInput[]
    NOT?: OutreachDraftWhereInput | OutreachDraftWhereInput[]
    id?: StringFilter<"OutreachDraft"> | string
    userId?: StringFilter<"OutreachDraft"> | string
    discoveredListingId?: StringFilter<"OutreachDraft"> | string
    recipientEmail?: StringFilter<"OutreachDraft"> | string
    recipientName?: StringNullableFilter<"OutreachDraft"> | string | null
    subject?: StringFilter<"OutreachDraft"> | string
    body?: StringFilter<"OutreachDraft"> | string
    auditSummary?: JsonNullableFilter<"OutreachDraft">
    status?: EnumOutreachDraftStatusFilter<"OutreachDraft"> | $Enums.OutreachDraftStatus
    sentAt?: DateTimeNullableFilter<"OutreachDraft"> | Date | string | null
    messageId?: StringNullableFilter<"OutreachDraft"> | string | null
    repliedAt?: DateTimeNullableFilter<"OutreachDraft"> | Date | string | null
    errorMessage?: StringNullableFilter<"OutreachDraft"> | string | null
    createdAt?: DateTimeFilter<"OutreachDraft"> | Date | string
    updatedAt?: DateTimeFilter<"OutreachDraft"> | Date | string
    followUps?: OutreachFollowUpListRelationFilter
    replies?: OutreachReplyListRelationFilter
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    discoveredListing?: XOR<DiscoveredListingScalarRelationFilter, DiscoveredListingWhereInput>
  }

  export type OutreachDraftOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    discoveredListingId?: SortOrder
    recipientEmail?: SortOrder
    recipientName?: SortOrderInput | SortOrder
    subject?: SortOrder
    body?: SortOrder
    auditSummary?: SortOrderInput | SortOrder
    status?: SortOrder
    sentAt?: SortOrderInput | SortOrder
    messageId?: SortOrderInput | SortOrder
    repliedAt?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    followUps?: OutreachFollowUpOrderByRelationAggregateInput
    replies?: OutreachReplyOrderByRelationAggregateInput
    user?: UserOrderByWithRelationInput
    discoveredListing?: DiscoveredListingOrderByWithRelationInput
  }

  export type OutreachDraftWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_discoveredListingId?: OutreachDraftUserIdDiscoveredListingIdCompoundUniqueInput
    AND?: OutreachDraftWhereInput | OutreachDraftWhereInput[]
    OR?: OutreachDraftWhereInput[]
    NOT?: OutreachDraftWhereInput | OutreachDraftWhereInput[]
    userId?: StringFilter<"OutreachDraft"> | string
    discoveredListingId?: StringFilter<"OutreachDraft"> | string
    recipientEmail?: StringFilter<"OutreachDraft"> | string
    recipientName?: StringNullableFilter<"OutreachDraft"> | string | null
    subject?: StringFilter<"OutreachDraft"> | string
    body?: StringFilter<"OutreachDraft"> | string
    auditSummary?: JsonNullableFilter<"OutreachDraft">
    status?: EnumOutreachDraftStatusFilter<"OutreachDraft"> | $Enums.OutreachDraftStatus
    sentAt?: DateTimeNullableFilter<"OutreachDraft"> | Date | string | null
    messageId?: StringNullableFilter<"OutreachDraft"> | string | null
    repliedAt?: DateTimeNullableFilter<"OutreachDraft"> | Date | string | null
    errorMessage?: StringNullableFilter<"OutreachDraft"> | string | null
    createdAt?: DateTimeFilter<"OutreachDraft"> | Date | string
    updatedAt?: DateTimeFilter<"OutreachDraft"> | Date | string
    followUps?: OutreachFollowUpListRelationFilter
    replies?: OutreachReplyListRelationFilter
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    discoveredListing?: XOR<DiscoveredListingScalarRelationFilter, DiscoveredListingWhereInput>
  }, "id" | "userId_discoveredListingId">

  export type OutreachDraftOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    discoveredListingId?: SortOrder
    recipientEmail?: SortOrder
    recipientName?: SortOrderInput | SortOrder
    subject?: SortOrder
    body?: SortOrder
    auditSummary?: SortOrderInput | SortOrder
    status?: SortOrder
    sentAt?: SortOrderInput | SortOrder
    messageId?: SortOrderInput | SortOrder
    repliedAt?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OutreachDraftCountOrderByAggregateInput
    _max?: OutreachDraftMaxOrderByAggregateInput
    _min?: OutreachDraftMinOrderByAggregateInput
  }

  export type OutreachDraftScalarWhereWithAggregatesInput = {
    AND?: OutreachDraftScalarWhereWithAggregatesInput | OutreachDraftScalarWhereWithAggregatesInput[]
    OR?: OutreachDraftScalarWhereWithAggregatesInput[]
    NOT?: OutreachDraftScalarWhereWithAggregatesInput | OutreachDraftScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OutreachDraft"> | string
    userId?: StringWithAggregatesFilter<"OutreachDraft"> | string
    discoveredListingId?: StringWithAggregatesFilter<"OutreachDraft"> | string
    recipientEmail?: StringWithAggregatesFilter<"OutreachDraft"> | string
    recipientName?: StringNullableWithAggregatesFilter<"OutreachDraft"> | string | null
    subject?: StringWithAggregatesFilter<"OutreachDraft"> | string
    body?: StringWithAggregatesFilter<"OutreachDraft"> | string
    auditSummary?: JsonNullableWithAggregatesFilter<"OutreachDraft">
    status?: EnumOutreachDraftStatusWithAggregatesFilter<"OutreachDraft"> | $Enums.OutreachDraftStatus
    sentAt?: DateTimeNullableWithAggregatesFilter<"OutreachDraft"> | Date | string | null
    messageId?: StringNullableWithAggregatesFilter<"OutreachDraft"> | string | null
    repliedAt?: DateTimeNullableWithAggregatesFilter<"OutreachDraft"> | Date | string | null
    errorMessage?: StringNullableWithAggregatesFilter<"OutreachDraft"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"OutreachDraft"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"OutreachDraft"> | Date | string
  }

  export type OutreachFollowUpWhereInput = {
    AND?: OutreachFollowUpWhereInput | OutreachFollowUpWhereInput[]
    OR?: OutreachFollowUpWhereInput[]
    NOT?: OutreachFollowUpWhereInput | OutreachFollowUpWhereInput[]
    id?: StringFilter<"OutreachFollowUp"> | string
    outreachDraftId?: StringFilter<"OutreachFollowUp"> | string
    stepNumber?: IntFilter<"OutreachFollowUp"> | number
    subject?: StringFilter<"OutreachFollowUp"> | string
    body?: StringFilter<"OutreachFollowUp"> | string
    status?: EnumOutreachDraftStatusFilter<"OutreachFollowUp"> | $Enums.OutreachDraftStatus
    scheduledAt?: DateTimeNullableFilter<"OutreachFollowUp"> | Date | string | null
    sentAt?: DateTimeNullableFilter<"OutreachFollowUp"> | Date | string | null
    messageId?: StringNullableFilter<"OutreachFollowUp"> | string | null
    errorMessage?: StringNullableFilter<"OutreachFollowUp"> | string | null
    createdAt?: DateTimeFilter<"OutreachFollowUp"> | Date | string
    updatedAt?: DateTimeFilter<"OutreachFollowUp"> | Date | string
    outreachDraft?: XOR<OutreachDraftScalarRelationFilter, OutreachDraftWhereInput>
  }

  export type OutreachFollowUpOrderByWithRelationInput = {
    id?: SortOrder
    outreachDraftId?: SortOrder
    stepNumber?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    status?: SortOrder
    scheduledAt?: SortOrderInput | SortOrder
    sentAt?: SortOrderInput | SortOrder
    messageId?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    outreachDraft?: OutreachDraftOrderByWithRelationInput
  }

  export type OutreachFollowUpWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    outreachDraftId_stepNumber?: OutreachFollowUpOutreachDraftIdStepNumberCompoundUniqueInput
    AND?: OutreachFollowUpWhereInput | OutreachFollowUpWhereInput[]
    OR?: OutreachFollowUpWhereInput[]
    NOT?: OutreachFollowUpWhereInput | OutreachFollowUpWhereInput[]
    outreachDraftId?: StringFilter<"OutreachFollowUp"> | string
    stepNumber?: IntFilter<"OutreachFollowUp"> | number
    subject?: StringFilter<"OutreachFollowUp"> | string
    body?: StringFilter<"OutreachFollowUp"> | string
    status?: EnumOutreachDraftStatusFilter<"OutreachFollowUp"> | $Enums.OutreachDraftStatus
    scheduledAt?: DateTimeNullableFilter<"OutreachFollowUp"> | Date | string | null
    sentAt?: DateTimeNullableFilter<"OutreachFollowUp"> | Date | string | null
    messageId?: StringNullableFilter<"OutreachFollowUp"> | string | null
    errorMessage?: StringNullableFilter<"OutreachFollowUp"> | string | null
    createdAt?: DateTimeFilter<"OutreachFollowUp"> | Date | string
    updatedAt?: DateTimeFilter<"OutreachFollowUp"> | Date | string
    outreachDraft?: XOR<OutreachDraftScalarRelationFilter, OutreachDraftWhereInput>
  }, "id" | "outreachDraftId_stepNumber">

  export type OutreachFollowUpOrderByWithAggregationInput = {
    id?: SortOrder
    outreachDraftId?: SortOrder
    stepNumber?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    status?: SortOrder
    scheduledAt?: SortOrderInput | SortOrder
    sentAt?: SortOrderInput | SortOrder
    messageId?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OutreachFollowUpCountOrderByAggregateInput
    _avg?: OutreachFollowUpAvgOrderByAggregateInput
    _max?: OutreachFollowUpMaxOrderByAggregateInput
    _min?: OutreachFollowUpMinOrderByAggregateInput
    _sum?: OutreachFollowUpSumOrderByAggregateInput
  }

  export type OutreachFollowUpScalarWhereWithAggregatesInput = {
    AND?: OutreachFollowUpScalarWhereWithAggregatesInput | OutreachFollowUpScalarWhereWithAggregatesInput[]
    OR?: OutreachFollowUpScalarWhereWithAggregatesInput[]
    NOT?: OutreachFollowUpScalarWhereWithAggregatesInput | OutreachFollowUpScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OutreachFollowUp"> | string
    outreachDraftId?: StringWithAggregatesFilter<"OutreachFollowUp"> | string
    stepNumber?: IntWithAggregatesFilter<"OutreachFollowUp"> | number
    subject?: StringWithAggregatesFilter<"OutreachFollowUp"> | string
    body?: StringWithAggregatesFilter<"OutreachFollowUp"> | string
    status?: EnumOutreachDraftStatusWithAggregatesFilter<"OutreachFollowUp"> | $Enums.OutreachDraftStatus
    scheduledAt?: DateTimeNullableWithAggregatesFilter<"OutreachFollowUp"> | Date | string | null
    sentAt?: DateTimeNullableWithAggregatesFilter<"OutreachFollowUp"> | Date | string | null
    messageId?: StringNullableWithAggregatesFilter<"OutreachFollowUp"> | string | null
    errorMessage?: StringNullableWithAggregatesFilter<"OutreachFollowUp"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"OutreachFollowUp"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"OutreachFollowUp"> | Date | string
  }

  export type OutreachReplyWhereInput = {
    AND?: OutreachReplyWhereInput | OutreachReplyWhereInput[]
    OR?: OutreachReplyWhereInput[]
    NOT?: OutreachReplyWhereInput | OutreachReplyWhereInput[]
    id?: StringFilter<"OutreachReply"> | string
    outreachDraftId?: StringFilter<"OutreachReply"> | string
    fromEmail?: StringFilter<"OutreachReply"> | string
    subject?: StringNullableFilter<"OutreachReply"> | string | null
    bodyText?: StringFilter<"OutreachReply"> | string
    messageId?: StringFilter<"OutreachReply"> | string
    inReplyTo?: StringNullableFilter<"OutreachReply"> | string | null
    receivedAt?: DateTimeFilter<"OutreachReply"> | Date | string
    createdAt?: DateTimeFilter<"OutreachReply"> | Date | string
    outreachDraft?: XOR<OutreachDraftScalarRelationFilter, OutreachDraftWhereInput>
  }

  export type OutreachReplyOrderByWithRelationInput = {
    id?: SortOrder
    outreachDraftId?: SortOrder
    fromEmail?: SortOrder
    subject?: SortOrderInput | SortOrder
    bodyText?: SortOrder
    messageId?: SortOrder
    inReplyTo?: SortOrderInput | SortOrder
    receivedAt?: SortOrder
    createdAt?: SortOrder
    outreachDraft?: OutreachDraftOrderByWithRelationInput
  }

  export type OutreachReplyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    messageId?: string
    AND?: OutreachReplyWhereInput | OutreachReplyWhereInput[]
    OR?: OutreachReplyWhereInput[]
    NOT?: OutreachReplyWhereInput | OutreachReplyWhereInput[]
    outreachDraftId?: StringFilter<"OutreachReply"> | string
    fromEmail?: StringFilter<"OutreachReply"> | string
    subject?: StringNullableFilter<"OutreachReply"> | string | null
    bodyText?: StringFilter<"OutreachReply"> | string
    inReplyTo?: StringNullableFilter<"OutreachReply"> | string | null
    receivedAt?: DateTimeFilter<"OutreachReply"> | Date | string
    createdAt?: DateTimeFilter<"OutreachReply"> | Date | string
    outreachDraft?: XOR<OutreachDraftScalarRelationFilter, OutreachDraftWhereInput>
  }, "id" | "messageId">

  export type OutreachReplyOrderByWithAggregationInput = {
    id?: SortOrder
    outreachDraftId?: SortOrder
    fromEmail?: SortOrder
    subject?: SortOrderInput | SortOrder
    bodyText?: SortOrder
    messageId?: SortOrder
    inReplyTo?: SortOrderInput | SortOrder
    receivedAt?: SortOrder
    createdAt?: SortOrder
    _count?: OutreachReplyCountOrderByAggregateInput
    _max?: OutreachReplyMaxOrderByAggregateInput
    _min?: OutreachReplyMinOrderByAggregateInput
  }

  export type OutreachReplyScalarWhereWithAggregatesInput = {
    AND?: OutreachReplyScalarWhereWithAggregatesInput | OutreachReplyScalarWhereWithAggregatesInput[]
    OR?: OutreachReplyScalarWhereWithAggregatesInput[]
    NOT?: OutreachReplyScalarWhereWithAggregatesInput | OutreachReplyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OutreachReply"> | string
    outreachDraftId?: StringWithAggregatesFilter<"OutreachReply"> | string
    fromEmail?: StringWithAggregatesFilter<"OutreachReply"> | string
    subject?: StringNullableWithAggregatesFilter<"OutreachReply"> | string | null
    bodyText?: StringWithAggregatesFilter<"OutreachReply"> | string
    messageId?: StringWithAggregatesFilter<"OutreachReply"> | string
    inReplyTo?: StringNullableWithAggregatesFilter<"OutreachReply"> | string | null
    receivedAt?: DateTimeWithAggregatesFilter<"OutreachReply"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"OutreachReply"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    memberships?: OrganizationMemberCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    createdCampaigns?: DiscoveryCampaignCreateNestedManyWithoutCreatedByInput
    emailConfiguration?: UserEmailConfigurationCreateNestedOneWithoutUserInput
    outreachDrafts?: OutreachDraftCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    memberships?: OrganizationMemberUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    createdCampaigns?: DiscoveryCampaignUncheckedCreateNestedManyWithoutCreatedByInput
    emailConfiguration?: UserEmailConfigurationUncheckedCreateNestedOneWithoutUserInput
    outreachDrafts?: OutreachDraftUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memberships?: OrganizationMemberUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    createdCampaigns?: DiscoveryCampaignUpdateManyWithoutCreatedByNestedInput
    emailConfiguration?: UserEmailConfigurationUpdateOneWithoutUserNestedInput
    outreachDrafts?: OutreachDraftUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memberships?: OrganizationMemberUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    createdCampaigns?: DiscoveryCampaignUncheckedUpdateManyWithoutCreatedByNestedInput
    emailConfiguration?: UserEmailConfigurationUncheckedUpdateOneWithoutUserNestedInput
    outreachDrafts?: OutreachDraftUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizationCreateInput = {
    id?: string
    name: string
    slug: string
    status?: $Enums.OrganizationStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    members?: OrganizationMemberCreateNestedManyWithoutOrganizationInput
    discoveryCampaigns?: DiscoveryCampaignCreateNestedManyWithoutOrganizationInput
    discoveredListings?: DiscoveredListingCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationUncheckedCreateInput = {
    id?: string
    name: string
    slug: string
    status?: $Enums.OrganizationStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    members?: OrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput
    discoveryCampaigns?: DiscoveryCampaignUncheckedCreateNestedManyWithoutOrganizationInput
    discoveredListings?: DiscoveredListingUncheckedCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    status?: EnumOrganizationStatusFieldUpdateOperationsInput | $Enums.OrganizationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    members?: OrganizationMemberUpdateManyWithoutOrganizationNestedInput
    discoveryCampaigns?: DiscoveryCampaignUpdateManyWithoutOrganizationNestedInput
    discoveredListings?: DiscoveredListingUpdateManyWithoutOrganizationNestedInput
  }

  export type OrganizationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    status?: EnumOrganizationStatusFieldUpdateOperationsInput | $Enums.OrganizationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    members?: OrganizationMemberUncheckedUpdateManyWithoutOrganizationNestedInput
    discoveryCampaigns?: DiscoveryCampaignUncheckedUpdateManyWithoutOrganizationNestedInput
    discoveredListings?: DiscoveredListingUncheckedUpdateManyWithoutOrganizationNestedInput
  }

  export type OrganizationCreateManyInput = {
    id?: string
    name: string
    slug: string
    status?: $Enums.OrganizationStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrganizationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    status?: EnumOrganizationStatusFieldUpdateOperationsInput | $Enums.OrganizationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    status?: EnumOrganizationStatusFieldUpdateOperationsInput | $Enums.OrganizationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizationMemberCreateInput = {
    id?: string
    role?: $Enums.OrganizationRole
    status?: $Enums.OrganizationMembershipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    organization: OrganizationCreateNestedOneWithoutMembersInput
    user: UserCreateNestedOneWithoutMembershipsInput
  }

  export type OrganizationMemberUncheckedCreateInput = {
    id?: string
    organizationId: string
    userId: string
    role?: $Enums.OrganizationRole
    status?: $Enums.OrganizationMembershipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrganizationMemberUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumOrganizationRoleFieldUpdateOperationsInput | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFieldUpdateOperationsInput | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    organization?: OrganizationUpdateOneRequiredWithoutMembersNestedInput
    user?: UserUpdateOneRequiredWithoutMembershipsNestedInput
  }

  export type OrganizationMemberUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: EnumOrganizationRoleFieldUpdateOperationsInput | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFieldUpdateOperationsInput | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizationMemberCreateManyInput = {
    id?: string
    organizationId: string
    userId: string
    role?: $Enums.OrganizationRole
    status?: $Enums.OrganizationMembershipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrganizationMemberUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumOrganizationRoleFieldUpdateOperationsInput | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFieldUpdateOperationsInput | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizationMemberUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: EnumOrganizationRoleFieldUpdateOperationsInput | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFieldUpdateOperationsInput | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenCreateInput = {
    id?: string
    tokenHash: string
    familyId: string
    expiresAt: Date | string
    createdAt?: Date | string
    revokedAt?: Date | string | null
    user: UserCreateNestedOneWithoutRefreshTokensInput
  }

  export type RefreshTokenUncheckedCreateInput = {
    id?: string
    userId: string
    tokenHash: string
    familyId: string
    expiresAt: Date | string
    createdAt?: Date | string
    revokedAt?: Date | string | null
  }

  export type RefreshTokenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutRefreshTokensNestedInput
  }

  export type RefreshTokenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RefreshTokenCreateManyInput = {
    id?: string
    userId: string
    tokenHash: string
    familyId: string
    expiresAt: Date | string
    createdAt?: Date | string
    revokedAt?: Date | string | null
  }

  export type RefreshTokenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RefreshTokenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DiscoveryCampaignCreateInput = {
    id?: string
    name: string
    query: string
    location?: string | null
    niche?: string | null
    maxResults?: number
    resultsCount?: number
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    status?: $Enums.CampaignStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    organization: OrganizationCreateNestedOneWithoutDiscoveryCampaignsInput
    createdBy?: UserCreateNestedOneWithoutCreatedCampaignsInput
    discoveredListings?: DiscoveredListingCreateNestedManyWithoutCampaignInput
  }

  export type DiscoveryCampaignUncheckedCreateInput = {
    id?: string
    organizationId: string
    createdById?: string | null
    name: string
    query: string
    location?: string | null
    niche?: string | null
    maxResults?: number
    resultsCount?: number
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    status?: $Enums.CampaignStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    discoveredListings?: DiscoveredListingUncheckedCreateNestedManyWithoutCampaignInput
  }

  export type DiscoveryCampaignUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    organization?: OrganizationUpdateOneRequiredWithoutDiscoveryCampaignsNestedInput
    createdBy?: UserUpdateOneWithoutCreatedCampaignsNestedInput
    discoveredListings?: DiscoveredListingUpdateManyWithoutCampaignNestedInput
  }

  export type DiscoveryCampaignUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    createdById?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    discoveredListings?: DiscoveredListingUncheckedUpdateManyWithoutCampaignNestedInput
  }

  export type DiscoveryCampaignCreateManyInput = {
    id?: string
    organizationId: string
    createdById?: string | null
    name: string
    query: string
    location?: string | null
    niche?: string | null
    maxResults?: number
    resultsCount?: number
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    status?: $Enums.CampaignStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DiscoveryCampaignUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DiscoveryCampaignUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    createdById?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DiscoveredListingCreateInput = {
    id?: string
    businessName: string
    websiteUrl?: string | null
    normalizedDomain?: string | null
    sourceType?: $Enums.DiscoverySourceType
    sourceName?: string | null
    directoryUrl?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    rating?: number | null
    reviewCount?: number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    organization: OrganizationCreateNestedOneWithoutDiscoveredListingsInput
    campaign: DiscoveryCampaignCreateNestedOneWithoutDiscoveredListingsInput
    outreachDrafts?: OutreachDraftCreateNestedManyWithoutDiscoveredListingInput
  }

  export type DiscoveredListingUncheckedCreateInput = {
    id?: string
    organizationId: string
    campaignId: string
    businessName: string
    websiteUrl?: string | null
    normalizedDomain?: string | null
    sourceType?: $Enums.DiscoverySourceType
    sourceName?: string | null
    directoryUrl?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    rating?: number | null
    reviewCount?: number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    outreachDrafts?: OutreachDraftUncheckedCreateNestedManyWithoutDiscoveredListingInput
  }

  export type DiscoveredListingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    organization?: OrganizationUpdateOneRequiredWithoutDiscoveredListingsNestedInput
    campaign?: DiscoveryCampaignUpdateOneRequiredWithoutDiscoveredListingsNestedInput
    outreachDrafts?: OutreachDraftUpdateManyWithoutDiscoveredListingNestedInput
  }

  export type DiscoveredListingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    outreachDrafts?: OutreachDraftUncheckedUpdateManyWithoutDiscoveredListingNestedInput
  }

  export type DiscoveredListingCreateManyInput = {
    id?: string
    organizationId: string
    campaignId: string
    businessName: string
    websiteUrl?: string | null
    normalizedDomain?: string | null
    sourceType?: $Enums.DiscoverySourceType
    sourceName?: string | null
    directoryUrl?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    rating?: number | null
    reviewCount?: number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DiscoveredListingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DiscoveredListingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserEmailConfigurationCreateInput = {
    id?: string
    fromName?: string | null
    fromEmail: string
    replyToEmail?: string | null
    host: string
    port: number
    secure?: boolean
    username: string
    encryptedSecret: string
    isVerified?: boolean
    lastVerifiedAt?: Date | string | null
    dailySendLimit?: number
    imapHost?: string | null
    imapPort?: number | null
    imapSecure?: boolean
    lastReplySyncAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutEmailConfigurationInput
  }

  export type UserEmailConfigurationUncheckedCreateInput = {
    id?: string
    userId: string
    fromName?: string | null
    fromEmail: string
    replyToEmail?: string | null
    host: string
    port: number
    secure?: boolean
    username: string
    encryptedSecret: string
    isVerified?: boolean
    lastVerifiedAt?: Date | string | null
    dailySendLimit?: number
    imapHost?: string | null
    imapPort?: number | null
    imapSecure?: boolean
    lastReplySyncAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserEmailConfigurationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromName?: NullableStringFieldUpdateOperationsInput | string | null
    fromEmail?: StringFieldUpdateOperationsInput | string
    replyToEmail?: NullableStringFieldUpdateOperationsInput | string | null
    host?: StringFieldUpdateOperationsInput | string
    port?: IntFieldUpdateOperationsInput | number
    secure?: BoolFieldUpdateOperationsInput | boolean
    username?: StringFieldUpdateOperationsInput | string
    encryptedSecret?: StringFieldUpdateOperationsInput | string
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    lastVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailySendLimit?: IntFieldUpdateOperationsInput | number
    imapHost?: NullableStringFieldUpdateOperationsInput | string | null
    imapPort?: NullableIntFieldUpdateOperationsInput | number | null
    imapSecure?: BoolFieldUpdateOperationsInput | boolean
    lastReplySyncAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutEmailConfigurationNestedInput
  }

  export type UserEmailConfigurationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    fromName?: NullableStringFieldUpdateOperationsInput | string | null
    fromEmail?: StringFieldUpdateOperationsInput | string
    replyToEmail?: NullableStringFieldUpdateOperationsInput | string | null
    host?: StringFieldUpdateOperationsInput | string
    port?: IntFieldUpdateOperationsInput | number
    secure?: BoolFieldUpdateOperationsInput | boolean
    username?: StringFieldUpdateOperationsInput | string
    encryptedSecret?: StringFieldUpdateOperationsInput | string
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    lastVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailySendLimit?: IntFieldUpdateOperationsInput | number
    imapHost?: NullableStringFieldUpdateOperationsInput | string | null
    imapPort?: NullableIntFieldUpdateOperationsInput | number | null
    imapSecure?: BoolFieldUpdateOperationsInput | boolean
    lastReplySyncAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserEmailConfigurationCreateManyInput = {
    id?: string
    userId: string
    fromName?: string | null
    fromEmail: string
    replyToEmail?: string | null
    host: string
    port: number
    secure?: boolean
    username: string
    encryptedSecret: string
    isVerified?: boolean
    lastVerifiedAt?: Date | string | null
    dailySendLimit?: number
    imapHost?: string | null
    imapPort?: number | null
    imapSecure?: boolean
    lastReplySyncAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserEmailConfigurationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromName?: NullableStringFieldUpdateOperationsInput | string | null
    fromEmail?: StringFieldUpdateOperationsInput | string
    replyToEmail?: NullableStringFieldUpdateOperationsInput | string | null
    host?: StringFieldUpdateOperationsInput | string
    port?: IntFieldUpdateOperationsInput | number
    secure?: BoolFieldUpdateOperationsInput | boolean
    username?: StringFieldUpdateOperationsInput | string
    encryptedSecret?: StringFieldUpdateOperationsInput | string
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    lastVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailySendLimit?: IntFieldUpdateOperationsInput | number
    imapHost?: NullableStringFieldUpdateOperationsInput | string | null
    imapPort?: NullableIntFieldUpdateOperationsInput | number | null
    imapSecure?: BoolFieldUpdateOperationsInput | boolean
    lastReplySyncAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserEmailConfigurationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    fromName?: NullableStringFieldUpdateOperationsInput | string | null
    fromEmail?: StringFieldUpdateOperationsInput | string
    replyToEmail?: NullableStringFieldUpdateOperationsInput | string | null
    host?: StringFieldUpdateOperationsInput | string
    port?: IntFieldUpdateOperationsInput | number
    secure?: BoolFieldUpdateOperationsInput | boolean
    username?: StringFieldUpdateOperationsInput | string
    encryptedSecret?: StringFieldUpdateOperationsInput | string
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    lastVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailySendLimit?: IntFieldUpdateOperationsInput | number
    imapHost?: NullableStringFieldUpdateOperationsInput | string | null
    imapPort?: NullableIntFieldUpdateOperationsInput | number | null
    imapSecure?: BoolFieldUpdateOperationsInput | boolean
    lastReplySyncAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachDraftCreateInput = {
    id?: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    followUps?: OutreachFollowUpCreateNestedManyWithoutOutreachDraftInput
    replies?: OutreachReplyCreateNestedManyWithoutOutreachDraftInput
    user: UserCreateNestedOneWithoutOutreachDraftsInput
    discoveredListing: DiscoveredListingCreateNestedOneWithoutOutreachDraftsInput
  }

  export type OutreachDraftUncheckedCreateInput = {
    id?: string
    userId: string
    discoveredListingId: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    followUps?: OutreachFollowUpUncheckedCreateNestedManyWithoutOutreachDraftInput
    replies?: OutreachReplyUncheckedCreateNestedManyWithoutOutreachDraftInput
  }

  export type OutreachDraftUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    followUps?: OutreachFollowUpUpdateManyWithoutOutreachDraftNestedInput
    replies?: OutreachReplyUpdateManyWithoutOutreachDraftNestedInput
    user?: UserUpdateOneRequiredWithoutOutreachDraftsNestedInput
    discoveredListing?: DiscoveredListingUpdateOneRequiredWithoutOutreachDraftsNestedInput
  }

  export type OutreachDraftUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    discoveredListingId?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    followUps?: OutreachFollowUpUncheckedUpdateManyWithoutOutreachDraftNestedInput
    replies?: OutreachReplyUncheckedUpdateManyWithoutOutreachDraftNestedInput
  }

  export type OutreachDraftCreateManyInput = {
    id?: string
    userId: string
    discoveredListingId: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OutreachDraftUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachDraftUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    discoveredListingId?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachFollowUpCreateInput = {
    id?: string
    stepNumber: number
    subject: string
    body: string
    status?: $Enums.OutreachDraftStatus
    scheduledAt?: Date | string | null
    sentAt?: Date | string | null
    messageId?: string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    outreachDraft: OutreachDraftCreateNestedOneWithoutFollowUpsInput
  }

  export type OutreachFollowUpUncheckedCreateInput = {
    id?: string
    outreachDraftId: string
    stepNumber: number
    subject: string
    body: string
    status?: $Enums.OutreachDraftStatus
    scheduledAt?: Date | string | null
    sentAt?: Date | string | null
    messageId?: string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OutreachFollowUpUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    stepNumber?: IntFieldUpdateOperationsInput | number
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    outreachDraft?: OutreachDraftUpdateOneRequiredWithoutFollowUpsNestedInput
  }

  export type OutreachFollowUpUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    outreachDraftId?: StringFieldUpdateOperationsInput | string
    stepNumber?: IntFieldUpdateOperationsInput | number
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachFollowUpCreateManyInput = {
    id?: string
    outreachDraftId: string
    stepNumber: number
    subject: string
    body: string
    status?: $Enums.OutreachDraftStatus
    scheduledAt?: Date | string | null
    sentAt?: Date | string | null
    messageId?: string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OutreachFollowUpUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    stepNumber?: IntFieldUpdateOperationsInput | number
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachFollowUpUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    outreachDraftId?: StringFieldUpdateOperationsInput | string
    stepNumber?: IntFieldUpdateOperationsInput | number
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachReplyCreateInput = {
    id?: string
    fromEmail: string
    subject?: string | null
    bodyText: string
    messageId: string
    inReplyTo?: string | null
    receivedAt: Date | string
    createdAt?: Date | string
    outreachDraft: OutreachDraftCreateNestedOneWithoutRepliesInput
  }

  export type OutreachReplyUncheckedCreateInput = {
    id?: string
    outreachDraftId: string
    fromEmail: string
    subject?: string | null
    bodyText: string
    messageId: string
    inReplyTo?: string | null
    receivedAt: Date | string
    createdAt?: Date | string
  }

  export type OutreachReplyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromEmail?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    bodyText?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    inReplyTo?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    outreachDraft?: OutreachDraftUpdateOneRequiredWithoutRepliesNestedInput
  }

  export type OutreachReplyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    outreachDraftId?: StringFieldUpdateOperationsInput | string
    fromEmail?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    bodyText?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    inReplyTo?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachReplyCreateManyInput = {
    id?: string
    outreachDraftId: string
    fromEmail: string
    subject?: string | null
    bodyText: string
    messageId: string
    inReplyTo?: string | null
    receivedAt: Date | string
    createdAt?: Date | string
  }

  export type OutreachReplyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromEmail?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    bodyText?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    inReplyTo?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachReplyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    outreachDraftId?: StringFieldUpdateOperationsInput | string
    fromEmail?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    bodyText?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    inReplyTo?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type EnumUserStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | EnumUserStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUserStatusFilter<$PrismaModel> | $Enums.UserStatus
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type OrganizationMemberListRelationFilter = {
    every?: OrganizationMemberWhereInput
    some?: OrganizationMemberWhereInput
    none?: OrganizationMemberWhereInput
  }

  export type RefreshTokenListRelationFilter = {
    every?: RefreshTokenWhereInput
    some?: RefreshTokenWhereInput
    none?: RefreshTokenWhereInput
  }

  export type DiscoveryCampaignListRelationFilter = {
    every?: DiscoveryCampaignWhereInput
    some?: DiscoveryCampaignWhereInput
    none?: DiscoveryCampaignWhereInput
  }

  export type UserEmailConfigurationNullableScalarRelationFilter = {
    is?: UserEmailConfigurationWhereInput | null
    isNot?: UserEmailConfigurationWhereInput | null
  }

  export type OutreachDraftListRelationFilter = {
    every?: OutreachDraftWhereInput
    some?: OutreachDraftWhereInput
    none?: OutreachDraftWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type OrganizationMemberOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RefreshTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DiscoveryCampaignOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OutreachDraftOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    status?: SortOrder
    isEmailVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    status?: SortOrder
    isEmailVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    status?: SortOrder
    isEmailVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type EnumUserStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | EnumUserStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUserStatusWithAggregatesFilter<$PrismaModel> | $Enums.UserStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserStatusFilter<$PrismaModel>
    _max?: NestedEnumUserStatusFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type EnumOrganizationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationStatus | EnumOrganizationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationStatus[] | ListEnumOrganizationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationStatus[] | ListEnumOrganizationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationStatusFilter<$PrismaModel> | $Enums.OrganizationStatus
  }

  export type DiscoveredListingListRelationFilter = {
    every?: DiscoveredListingWhereInput
    some?: DiscoveredListingWhereInput
    none?: DiscoveredListingWhereInput
  }

  export type DiscoveredListingOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrganizationCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrganizationMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrganizationMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumOrganizationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationStatus | EnumOrganizationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationStatus[] | ListEnumOrganizationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationStatus[] | ListEnumOrganizationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrganizationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrganizationStatusFilter<$PrismaModel>
    _max?: NestedEnumOrganizationStatusFilter<$PrismaModel>
  }

  export type EnumOrganizationRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationRole | EnumOrganizationRoleFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationRole[] | ListEnumOrganizationRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationRole[] | ListEnumOrganizationRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationRoleFilter<$PrismaModel> | $Enums.OrganizationRole
  }

  export type EnumOrganizationMembershipStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationMembershipStatus | EnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationMembershipStatus[] | ListEnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationMembershipStatus[] | ListEnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationMembershipStatusFilter<$PrismaModel> | $Enums.OrganizationMembershipStatus
  }

  export type OrganizationScalarRelationFilter = {
    is?: OrganizationWhereInput
    isNot?: OrganizationWhereInput
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type OrganizationMemberOrganizationIdUserIdCompoundUniqueInput = {
    organizationId: string
    userId: string
  }

  export type OrganizationMemberCountOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrganizationMemberMaxOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrganizationMemberMinOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumOrganizationRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationRole | EnumOrganizationRoleFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationRole[] | ListEnumOrganizationRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationRole[] | ListEnumOrganizationRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationRoleWithAggregatesFilter<$PrismaModel> | $Enums.OrganizationRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrganizationRoleFilter<$PrismaModel>
    _max?: NestedEnumOrganizationRoleFilter<$PrismaModel>
  }

  export type EnumOrganizationMembershipStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationMembershipStatus | EnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationMembershipStatus[] | ListEnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationMembershipStatus[] | ListEnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationMembershipStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrganizationMembershipStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrganizationMembershipStatusFilter<$PrismaModel>
    _max?: NestedEnumOrganizationMembershipStatusFilter<$PrismaModel>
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

  export type RefreshTokenCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    tokenHash?: SortOrder
    familyId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    revokedAt?: SortOrder
  }

  export type RefreshTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    tokenHash?: SortOrder
    familyId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    revokedAt?: SortOrder
  }

  export type RefreshTokenMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    tokenHash?: SortOrder
    familyId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    revokedAt?: SortOrder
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

  export type EnumCampaignStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignStatus | EnumCampaignStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignStatusFilter<$PrismaModel> | $Enums.CampaignStatus
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type DiscoveryCampaignCountOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    createdById?: SortOrder
    name?: SortOrder
    query?: SortOrder
    location?: SortOrder
    niche?: SortOrder
    maxResults?: SortOrder
    resultsCount?: SortOrder
    errorMessage?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DiscoveryCampaignAvgOrderByAggregateInput = {
    maxResults?: SortOrder
    resultsCount?: SortOrder
  }

  export type DiscoveryCampaignMaxOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    createdById?: SortOrder
    name?: SortOrder
    query?: SortOrder
    location?: SortOrder
    niche?: SortOrder
    maxResults?: SortOrder
    resultsCount?: SortOrder
    errorMessage?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DiscoveryCampaignMinOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    createdById?: SortOrder
    name?: SortOrder
    query?: SortOrder
    location?: SortOrder
    niche?: SortOrder
    maxResults?: SortOrder
    resultsCount?: SortOrder
    errorMessage?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DiscoveryCampaignSumOrderByAggregateInput = {
    maxResults?: SortOrder
    resultsCount?: SortOrder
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

  export type EnumCampaignStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignStatus | EnumCampaignStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignStatusWithAggregatesFilter<$PrismaModel> | $Enums.CampaignStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCampaignStatusFilter<$PrismaModel>
    _max?: NestedEnumCampaignStatusFilter<$PrismaModel>
  }

  export type EnumDiscoverySourceTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscoverySourceType | EnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DiscoverySourceType[] | ListEnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscoverySourceType[] | ListEnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscoverySourceTypeFilter<$PrismaModel> | $Enums.DiscoverySourceType
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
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

  export type DiscoveryCampaignScalarRelationFilter = {
    is?: DiscoveryCampaignWhereInput
    isNot?: DiscoveryCampaignWhereInput
  }

  export type DiscoveredListingCountOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    campaignId?: SortOrder
    businessName?: SortOrder
    websiteUrl?: SortOrder
    normalizedDomain?: SortOrder
    sourceType?: SortOrder
    sourceName?: SortOrder
    directoryUrl?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    rating?: SortOrder
    reviewCount?: SortOrder
    rawPayload?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DiscoveredListingAvgOrderByAggregateInput = {
    rating?: SortOrder
    reviewCount?: SortOrder
  }

  export type DiscoveredListingMaxOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    campaignId?: SortOrder
    businessName?: SortOrder
    websiteUrl?: SortOrder
    normalizedDomain?: SortOrder
    sourceType?: SortOrder
    sourceName?: SortOrder
    directoryUrl?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    rating?: SortOrder
    reviewCount?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DiscoveredListingMinOrderByAggregateInput = {
    id?: SortOrder
    organizationId?: SortOrder
    campaignId?: SortOrder
    businessName?: SortOrder
    websiteUrl?: SortOrder
    normalizedDomain?: SortOrder
    sourceType?: SortOrder
    sourceName?: SortOrder
    directoryUrl?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    rating?: SortOrder
    reviewCount?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DiscoveredListingSumOrderByAggregateInput = {
    rating?: SortOrder
    reviewCount?: SortOrder
  }

  export type EnumDiscoverySourceTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscoverySourceType | EnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DiscoverySourceType[] | ListEnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscoverySourceType[] | ListEnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscoverySourceTypeWithAggregatesFilter<$PrismaModel> | $Enums.DiscoverySourceType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDiscoverySourceTypeFilter<$PrismaModel>
    _max?: NestedEnumDiscoverySourceTypeFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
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

  export type UserEmailConfigurationCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    fromName?: SortOrder
    fromEmail?: SortOrder
    replyToEmail?: SortOrder
    host?: SortOrder
    port?: SortOrder
    secure?: SortOrder
    username?: SortOrder
    encryptedSecret?: SortOrder
    isVerified?: SortOrder
    lastVerifiedAt?: SortOrder
    dailySendLimit?: SortOrder
    imapHost?: SortOrder
    imapPort?: SortOrder
    imapSecure?: SortOrder
    lastReplySyncAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserEmailConfigurationAvgOrderByAggregateInput = {
    port?: SortOrder
    dailySendLimit?: SortOrder
    imapPort?: SortOrder
  }

  export type UserEmailConfigurationMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    fromName?: SortOrder
    fromEmail?: SortOrder
    replyToEmail?: SortOrder
    host?: SortOrder
    port?: SortOrder
    secure?: SortOrder
    username?: SortOrder
    encryptedSecret?: SortOrder
    isVerified?: SortOrder
    lastVerifiedAt?: SortOrder
    dailySendLimit?: SortOrder
    imapHost?: SortOrder
    imapPort?: SortOrder
    imapSecure?: SortOrder
    lastReplySyncAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserEmailConfigurationMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    fromName?: SortOrder
    fromEmail?: SortOrder
    replyToEmail?: SortOrder
    host?: SortOrder
    port?: SortOrder
    secure?: SortOrder
    username?: SortOrder
    encryptedSecret?: SortOrder
    isVerified?: SortOrder
    lastVerifiedAt?: SortOrder
    dailySendLimit?: SortOrder
    imapHost?: SortOrder
    imapPort?: SortOrder
    imapSecure?: SortOrder
    lastReplySyncAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserEmailConfigurationSumOrderByAggregateInput = {
    port?: SortOrder
    dailySendLimit?: SortOrder
    imapPort?: SortOrder
  }

  export type EnumOutreachDraftStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OutreachDraftStatus | EnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutreachDraftStatus[] | ListEnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutreachDraftStatus[] | ListEnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutreachDraftStatusFilter<$PrismaModel> | $Enums.OutreachDraftStatus
  }

  export type OutreachFollowUpListRelationFilter = {
    every?: OutreachFollowUpWhereInput
    some?: OutreachFollowUpWhereInput
    none?: OutreachFollowUpWhereInput
  }

  export type OutreachReplyListRelationFilter = {
    every?: OutreachReplyWhereInput
    some?: OutreachReplyWhereInput
    none?: OutreachReplyWhereInput
  }

  export type DiscoveredListingScalarRelationFilter = {
    is?: DiscoveredListingWhereInput
    isNot?: DiscoveredListingWhereInput
  }

  export type OutreachFollowUpOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OutreachReplyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OutreachDraftUserIdDiscoveredListingIdCompoundUniqueInput = {
    userId: string
    discoveredListingId: string
  }

  export type OutreachDraftCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    discoveredListingId?: SortOrder
    recipientEmail?: SortOrder
    recipientName?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    auditSummary?: SortOrder
    status?: SortOrder
    sentAt?: SortOrder
    messageId?: SortOrder
    repliedAt?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OutreachDraftMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    discoveredListingId?: SortOrder
    recipientEmail?: SortOrder
    recipientName?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    status?: SortOrder
    sentAt?: SortOrder
    messageId?: SortOrder
    repliedAt?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OutreachDraftMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    discoveredListingId?: SortOrder
    recipientEmail?: SortOrder
    recipientName?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    status?: SortOrder
    sentAt?: SortOrder
    messageId?: SortOrder
    repliedAt?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumOutreachDraftStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OutreachDraftStatus | EnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutreachDraftStatus[] | ListEnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutreachDraftStatus[] | ListEnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutreachDraftStatusWithAggregatesFilter<$PrismaModel> | $Enums.OutreachDraftStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOutreachDraftStatusFilter<$PrismaModel>
    _max?: NestedEnumOutreachDraftStatusFilter<$PrismaModel>
  }

  export type OutreachDraftScalarRelationFilter = {
    is?: OutreachDraftWhereInput
    isNot?: OutreachDraftWhereInput
  }

  export type OutreachFollowUpOutreachDraftIdStepNumberCompoundUniqueInput = {
    outreachDraftId: string
    stepNumber: number
  }

  export type OutreachFollowUpCountOrderByAggregateInput = {
    id?: SortOrder
    outreachDraftId?: SortOrder
    stepNumber?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    status?: SortOrder
    scheduledAt?: SortOrder
    sentAt?: SortOrder
    messageId?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OutreachFollowUpAvgOrderByAggregateInput = {
    stepNumber?: SortOrder
  }

  export type OutreachFollowUpMaxOrderByAggregateInput = {
    id?: SortOrder
    outreachDraftId?: SortOrder
    stepNumber?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    status?: SortOrder
    scheduledAt?: SortOrder
    sentAt?: SortOrder
    messageId?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OutreachFollowUpMinOrderByAggregateInput = {
    id?: SortOrder
    outreachDraftId?: SortOrder
    stepNumber?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    status?: SortOrder
    scheduledAt?: SortOrder
    sentAt?: SortOrder
    messageId?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OutreachFollowUpSumOrderByAggregateInput = {
    stepNumber?: SortOrder
  }

  export type OutreachReplyCountOrderByAggregateInput = {
    id?: SortOrder
    outreachDraftId?: SortOrder
    fromEmail?: SortOrder
    subject?: SortOrder
    bodyText?: SortOrder
    messageId?: SortOrder
    inReplyTo?: SortOrder
    receivedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OutreachReplyMaxOrderByAggregateInput = {
    id?: SortOrder
    outreachDraftId?: SortOrder
    fromEmail?: SortOrder
    subject?: SortOrder
    bodyText?: SortOrder
    messageId?: SortOrder
    inReplyTo?: SortOrder
    receivedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OutreachReplyMinOrderByAggregateInput = {
    id?: SortOrder
    outreachDraftId?: SortOrder
    fromEmail?: SortOrder
    subject?: SortOrder
    bodyText?: SortOrder
    messageId?: SortOrder
    inReplyTo?: SortOrder
    receivedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OrganizationMemberCreateNestedManyWithoutUserInput = {
    create?: XOR<OrganizationMemberCreateWithoutUserInput, OrganizationMemberUncheckedCreateWithoutUserInput> | OrganizationMemberCreateWithoutUserInput[] | OrganizationMemberUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrganizationMemberCreateOrConnectWithoutUserInput | OrganizationMemberCreateOrConnectWithoutUserInput[]
    createMany?: OrganizationMemberCreateManyUserInputEnvelope
    connect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
  }

  export type RefreshTokenCreateNestedManyWithoutUserInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type DiscoveryCampaignCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<DiscoveryCampaignCreateWithoutCreatedByInput, DiscoveryCampaignUncheckedCreateWithoutCreatedByInput> | DiscoveryCampaignCreateWithoutCreatedByInput[] | DiscoveryCampaignUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: DiscoveryCampaignCreateOrConnectWithoutCreatedByInput | DiscoveryCampaignCreateOrConnectWithoutCreatedByInput[]
    createMany?: DiscoveryCampaignCreateManyCreatedByInputEnvelope
    connect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
  }

  export type UserEmailConfigurationCreateNestedOneWithoutUserInput = {
    create?: XOR<UserEmailConfigurationCreateWithoutUserInput, UserEmailConfigurationUncheckedCreateWithoutUserInput>
    connectOrCreate?: UserEmailConfigurationCreateOrConnectWithoutUserInput
    connect?: UserEmailConfigurationWhereUniqueInput
  }

  export type OutreachDraftCreateNestedManyWithoutUserInput = {
    create?: XOR<OutreachDraftCreateWithoutUserInput, OutreachDraftUncheckedCreateWithoutUserInput> | OutreachDraftCreateWithoutUserInput[] | OutreachDraftUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutUserInput | OutreachDraftCreateOrConnectWithoutUserInput[]
    createMany?: OutreachDraftCreateManyUserInputEnvelope
    connect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
  }

  export type OrganizationMemberUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<OrganizationMemberCreateWithoutUserInput, OrganizationMemberUncheckedCreateWithoutUserInput> | OrganizationMemberCreateWithoutUserInput[] | OrganizationMemberUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrganizationMemberCreateOrConnectWithoutUserInput | OrganizationMemberCreateOrConnectWithoutUserInput[]
    createMany?: OrganizationMemberCreateManyUserInputEnvelope
    connect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
  }

  export type RefreshTokenUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type DiscoveryCampaignUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<DiscoveryCampaignCreateWithoutCreatedByInput, DiscoveryCampaignUncheckedCreateWithoutCreatedByInput> | DiscoveryCampaignCreateWithoutCreatedByInput[] | DiscoveryCampaignUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: DiscoveryCampaignCreateOrConnectWithoutCreatedByInput | DiscoveryCampaignCreateOrConnectWithoutCreatedByInput[]
    createMany?: DiscoveryCampaignCreateManyCreatedByInputEnvelope
    connect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
  }

  export type UserEmailConfigurationUncheckedCreateNestedOneWithoutUserInput = {
    create?: XOR<UserEmailConfigurationCreateWithoutUserInput, UserEmailConfigurationUncheckedCreateWithoutUserInput>
    connectOrCreate?: UserEmailConfigurationCreateOrConnectWithoutUserInput
    connect?: UserEmailConfigurationWhereUniqueInput
  }

  export type OutreachDraftUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<OutreachDraftCreateWithoutUserInput, OutreachDraftUncheckedCreateWithoutUserInput> | OutreachDraftCreateWithoutUserInput[] | OutreachDraftUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutUserInput | OutreachDraftCreateOrConnectWithoutUserInput[]
    createMany?: OutreachDraftCreateManyUserInputEnvelope
    connect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type EnumUserStatusFieldUpdateOperationsInput = {
    set?: $Enums.UserStatus
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type OrganizationMemberUpdateManyWithoutUserNestedInput = {
    create?: XOR<OrganizationMemberCreateWithoutUserInput, OrganizationMemberUncheckedCreateWithoutUserInput> | OrganizationMemberCreateWithoutUserInput[] | OrganizationMemberUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrganizationMemberCreateOrConnectWithoutUserInput | OrganizationMemberCreateOrConnectWithoutUserInput[]
    upsert?: OrganizationMemberUpsertWithWhereUniqueWithoutUserInput | OrganizationMemberUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OrganizationMemberCreateManyUserInputEnvelope
    set?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    disconnect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    delete?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    connect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    update?: OrganizationMemberUpdateWithWhereUniqueWithoutUserInput | OrganizationMemberUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OrganizationMemberUpdateManyWithWhereWithoutUserInput | OrganizationMemberUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OrganizationMemberScalarWhereInput | OrganizationMemberScalarWhereInput[]
  }

  export type RefreshTokenUpdateManyWithoutUserNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutUserInput | RefreshTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutUserInput | RefreshTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutUserInput | RefreshTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type DiscoveryCampaignUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<DiscoveryCampaignCreateWithoutCreatedByInput, DiscoveryCampaignUncheckedCreateWithoutCreatedByInput> | DiscoveryCampaignCreateWithoutCreatedByInput[] | DiscoveryCampaignUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: DiscoveryCampaignCreateOrConnectWithoutCreatedByInput | DiscoveryCampaignCreateOrConnectWithoutCreatedByInput[]
    upsert?: DiscoveryCampaignUpsertWithWhereUniqueWithoutCreatedByInput | DiscoveryCampaignUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: DiscoveryCampaignCreateManyCreatedByInputEnvelope
    set?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    disconnect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    delete?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    connect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    update?: DiscoveryCampaignUpdateWithWhereUniqueWithoutCreatedByInput | DiscoveryCampaignUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: DiscoveryCampaignUpdateManyWithWhereWithoutCreatedByInput | DiscoveryCampaignUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: DiscoveryCampaignScalarWhereInput | DiscoveryCampaignScalarWhereInput[]
  }

  export type UserEmailConfigurationUpdateOneWithoutUserNestedInput = {
    create?: XOR<UserEmailConfigurationCreateWithoutUserInput, UserEmailConfigurationUncheckedCreateWithoutUserInput>
    connectOrCreate?: UserEmailConfigurationCreateOrConnectWithoutUserInput
    upsert?: UserEmailConfigurationUpsertWithoutUserInput
    disconnect?: UserEmailConfigurationWhereInput | boolean
    delete?: UserEmailConfigurationWhereInput | boolean
    connect?: UserEmailConfigurationWhereUniqueInput
    update?: XOR<XOR<UserEmailConfigurationUpdateToOneWithWhereWithoutUserInput, UserEmailConfigurationUpdateWithoutUserInput>, UserEmailConfigurationUncheckedUpdateWithoutUserInput>
  }

  export type OutreachDraftUpdateManyWithoutUserNestedInput = {
    create?: XOR<OutreachDraftCreateWithoutUserInput, OutreachDraftUncheckedCreateWithoutUserInput> | OutreachDraftCreateWithoutUserInput[] | OutreachDraftUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutUserInput | OutreachDraftCreateOrConnectWithoutUserInput[]
    upsert?: OutreachDraftUpsertWithWhereUniqueWithoutUserInput | OutreachDraftUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OutreachDraftCreateManyUserInputEnvelope
    set?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    disconnect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    delete?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    connect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    update?: OutreachDraftUpdateWithWhereUniqueWithoutUserInput | OutreachDraftUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OutreachDraftUpdateManyWithWhereWithoutUserInput | OutreachDraftUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OutreachDraftScalarWhereInput | OutreachDraftScalarWhereInput[]
  }

  export type OrganizationMemberUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<OrganizationMemberCreateWithoutUserInput, OrganizationMemberUncheckedCreateWithoutUserInput> | OrganizationMemberCreateWithoutUserInput[] | OrganizationMemberUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrganizationMemberCreateOrConnectWithoutUserInput | OrganizationMemberCreateOrConnectWithoutUserInput[]
    upsert?: OrganizationMemberUpsertWithWhereUniqueWithoutUserInput | OrganizationMemberUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OrganizationMemberCreateManyUserInputEnvelope
    set?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    disconnect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    delete?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    connect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    update?: OrganizationMemberUpdateWithWhereUniqueWithoutUserInput | OrganizationMemberUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OrganizationMemberUpdateManyWithWhereWithoutUserInput | OrganizationMemberUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OrganizationMemberScalarWhereInput | OrganizationMemberScalarWhereInput[]
  }

  export type RefreshTokenUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutUserInput | RefreshTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutUserInput | RefreshTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutUserInput | RefreshTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type DiscoveryCampaignUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<DiscoveryCampaignCreateWithoutCreatedByInput, DiscoveryCampaignUncheckedCreateWithoutCreatedByInput> | DiscoveryCampaignCreateWithoutCreatedByInput[] | DiscoveryCampaignUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: DiscoveryCampaignCreateOrConnectWithoutCreatedByInput | DiscoveryCampaignCreateOrConnectWithoutCreatedByInput[]
    upsert?: DiscoveryCampaignUpsertWithWhereUniqueWithoutCreatedByInput | DiscoveryCampaignUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: DiscoveryCampaignCreateManyCreatedByInputEnvelope
    set?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    disconnect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    delete?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    connect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    update?: DiscoveryCampaignUpdateWithWhereUniqueWithoutCreatedByInput | DiscoveryCampaignUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: DiscoveryCampaignUpdateManyWithWhereWithoutCreatedByInput | DiscoveryCampaignUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: DiscoveryCampaignScalarWhereInput | DiscoveryCampaignScalarWhereInput[]
  }

  export type UserEmailConfigurationUncheckedUpdateOneWithoutUserNestedInput = {
    create?: XOR<UserEmailConfigurationCreateWithoutUserInput, UserEmailConfigurationUncheckedCreateWithoutUserInput>
    connectOrCreate?: UserEmailConfigurationCreateOrConnectWithoutUserInput
    upsert?: UserEmailConfigurationUpsertWithoutUserInput
    disconnect?: UserEmailConfigurationWhereInput | boolean
    delete?: UserEmailConfigurationWhereInput | boolean
    connect?: UserEmailConfigurationWhereUniqueInput
    update?: XOR<XOR<UserEmailConfigurationUpdateToOneWithWhereWithoutUserInput, UserEmailConfigurationUpdateWithoutUserInput>, UserEmailConfigurationUncheckedUpdateWithoutUserInput>
  }

  export type OutreachDraftUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<OutreachDraftCreateWithoutUserInput, OutreachDraftUncheckedCreateWithoutUserInput> | OutreachDraftCreateWithoutUserInput[] | OutreachDraftUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutUserInput | OutreachDraftCreateOrConnectWithoutUserInput[]
    upsert?: OutreachDraftUpsertWithWhereUniqueWithoutUserInput | OutreachDraftUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OutreachDraftCreateManyUserInputEnvelope
    set?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    disconnect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    delete?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    connect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    update?: OutreachDraftUpdateWithWhereUniqueWithoutUserInput | OutreachDraftUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OutreachDraftUpdateManyWithWhereWithoutUserInput | OutreachDraftUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OutreachDraftScalarWhereInput | OutreachDraftScalarWhereInput[]
  }

  export type OrganizationMemberCreateNestedManyWithoutOrganizationInput = {
    create?: XOR<OrganizationMemberCreateWithoutOrganizationInput, OrganizationMemberUncheckedCreateWithoutOrganizationInput> | OrganizationMemberCreateWithoutOrganizationInput[] | OrganizationMemberUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: OrganizationMemberCreateOrConnectWithoutOrganizationInput | OrganizationMemberCreateOrConnectWithoutOrganizationInput[]
    createMany?: OrganizationMemberCreateManyOrganizationInputEnvelope
    connect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
  }

  export type DiscoveryCampaignCreateNestedManyWithoutOrganizationInput = {
    create?: XOR<DiscoveryCampaignCreateWithoutOrganizationInput, DiscoveryCampaignUncheckedCreateWithoutOrganizationInput> | DiscoveryCampaignCreateWithoutOrganizationInput[] | DiscoveryCampaignUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: DiscoveryCampaignCreateOrConnectWithoutOrganizationInput | DiscoveryCampaignCreateOrConnectWithoutOrganizationInput[]
    createMany?: DiscoveryCampaignCreateManyOrganizationInputEnvelope
    connect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
  }

  export type DiscoveredListingCreateNestedManyWithoutOrganizationInput = {
    create?: XOR<DiscoveredListingCreateWithoutOrganizationInput, DiscoveredListingUncheckedCreateWithoutOrganizationInput> | DiscoveredListingCreateWithoutOrganizationInput[] | DiscoveredListingUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: DiscoveredListingCreateOrConnectWithoutOrganizationInput | DiscoveredListingCreateOrConnectWithoutOrganizationInput[]
    createMany?: DiscoveredListingCreateManyOrganizationInputEnvelope
    connect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
  }

  export type OrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput = {
    create?: XOR<OrganizationMemberCreateWithoutOrganizationInput, OrganizationMemberUncheckedCreateWithoutOrganizationInput> | OrganizationMemberCreateWithoutOrganizationInput[] | OrganizationMemberUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: OrganizationMemberCreateOrConnectWithoutOrganizationInput | OrganizationMemberCreateOrConnectWithoutOrganizationInput[]
    createMany?: OrganizationMemberCreateManyOrganizationInputEnvelope
    connect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
  }

  export type DiscoveryCampaignUncheckedCreateNestedManyWithoutOrganizationInput = {
    create?: XOR<DiscoveryCampaignCreateWithoutOrganizationInput, DiscoveryCampaignUncheckedCreateWithoutOrganizationInput> | DiscoveryCampaignCreateWithoutOrganizationInput[] | DiscoveryCampaignUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: DiscoveryCampaignCreateOrConnectWithoutOrganizationInput | DiscoveryCampaignCreateOrConnectWithoutOrganizationInput[]
    createMany?: DiscoveryCampaignCreateManyOrganizationInputEnvelope
    connect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
  }

  export type DiscoveredListingUncheckedCreateNestedManyWithoutOrganizationInput = {
    create?: XOR<DiscoveredListingCreateWithoutOrganizationInput, DiscoveredListingUncheckedCreateWithoutOrganizationInput> | DiscoveredListingCreateWithoutOrganizationInput[] | DiscoveredListingUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: DiscoveredListingCreateOrConnectWithoutOrganizationInput | DiscoveredListingCreateOrConnectWithoutOrganizationInput[]
    createMany?: DiscoveredListingCreateManyOrganizationInputEnvelope
    connect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
  }

  export type EnumOrganizationStatusFieldUpdateOperationsInput = {
    set?: $Enums.OrganizationStatus
  }

  export type OrganizationMemberUpdateManyWithoutOrganizationNestedInput = {
    create?: XOR<OrganizationMemberCreateWithoutOrganizationInput, OrganizationMemberUncheckedCreateWithoutOrganizationInput> | OrganizationMemberCreateWithoutOrganizationInput[] | OrganizationMemberUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: OrganizationMemberCreateOrConnectWithoutOrganizationInput | OrganizationMemberCreateOrConnectWithoutOrganizationInput[]
    upsert?: OrganizationMemberUpsertWithWhereUniqueWithoutOrganizationInput | OrganizationMemberUpsertWithWhereUniqueWithoutOrganizationInput[]
    createMany?: OrganizationMemberCreateManyOrganizationInputEnvelope
    set?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    disconnect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    delete?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    connect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    update?: OrganizationMemberUpdateWithWhereUniqueWithoutOrganizationInput | OrganizationMemberUpdateWithWhereUniqueWithoutOrganizationInput[]
    updateMany?: OrganizationMemberUpdateManyWithWhereWithoutOrganizationInput | OrganizationMemberUpdateManyWithWhereWithoutOrganizationInput[]
    deleteMany?: OrganizationMemberScalarWhereInput | OrganizationMemberScalarWhereInput[]
  }

  export type DiscoveryCampaignUpdateManyWithoutOrganizationNestedInput = {
    create?: XOR<DiscoveryCampaignCreateWithoutOrganizationInput, DiscoveryCampaignUncheckedCreateWithoutOrganizationInput> | DiscoveryCampaignCreateWithoutOrganizationInput[] | DiscoveryCampaignUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: DiscoveryCampaignCreateOrConnectWithoutOrganizationInput | DiscoveryCampaignCreateOrConnectWithoutOrganizationInput[]
    upsert?: DiscoveryCampaignUpsertWithWhereUniqueWithoutOrganizationInput | DiscoveryCampaignUpsertWithWhereUniqueWithoutOrganizationInput[]
    createMany?: DiscoveryCampaignCreateManyOrganizationInputEnvelope
    set?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    disconnect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    delete?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    connect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    update?: DiscoveryCampaignUpdateWithWhereUniqueWithoutOrganizationInput | DiscoveryCampaignUpdateWithWhereUniqueWithoutOrganizationInput[]
    updateMany?: DiscoveryCampaignUpdateManyWithWhereWithoutOrganizationInput | DiscoveryCampaignUpdateManyWithWhereWithoutOrganizationInput[]
    deleteMany?: DiscoveryCampaignScalarWhereInput | DiscoveryCampaignScalarWhereInput[]
  }

  export type DiscoveredListingUpdateManyWithoutOrganizationNestedInput = {
    create?: XOR<DiscoveredListingCreateWithoutOrganizationInput, DiscoveredListingUncheckedCreateWithoutOrganizationInput> | DiscoveredListingCreateWithoutOrganizationInput[] | DiscoveredListingUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: DiscoveredListingCreateOrConnectWithoutOrganizationInput | DiscoveredListingCreateOrConnectWithoutOrganizationInput[]
    upsert?: DiscoveredListingUpsertWithWhereUniqueWithoutOrganizationInput | DiscoveredListingUpsertWithWhereUniqueWithoutOrganizationInput[]
    createMany?: DiscoveredListingCreateManyOrganizationInputEnvelope
    set?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    disconnect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    delete?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    connect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    update?: DiscoveredListingUpdateWithWhereUniqueWithoutOrganizationInput | DiscoveredListingUpdateWithWhereUniqueWithoutOrganizationInput[]
    updateMany?: DiscoveredListingUpdateManyWithWhereWithoutOrganizationInput | DiscoveredListingUpdateManyWithWhereWithoutOrganizationInput[]
    deleteMany?: DiscoveredListingScalarWhereInput | DiscoveredListingScalarWhereInput[]
  }

  export type OrganizationMemberUncheckedUpdateManyWithoutOrganizationNestedInput = {
    create?: XOR<OrganizationMemberCreateWithoutOrganizationInput, OrganizationMemberUncheckedCreateWithoutOrganizationInput> | OrganizationMemberCreateWithoutOrganizationInput[] | OrganizationMemberUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: OrganizationMemberCreateOrConnectWithoutOrganizationInput | OrganizationMemberCreateOrConnectWithoutOrganizationInput[]
    upsert?: OrganizationMemberUpsertWithWhereUniqueWithoutOrganizationInput | OrganizationMemberUpsertWithWhereUniqueWithoutOrganizationInput[]
    createMany?: OrganizationMemberCreateManyOrganizationInputEnvelope
    set?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    disconnect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    delete?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    connect?: OrganizationMemberWhereUniqueInput | OrganizationMemberWhereUniqueInput[]
    update?: OrganizationMemberUpdateWithWhereUniqueWithoutOrganizationInput | OrganizationMemberUpdateWithWhereUniqueWithoutOrganizationInput[]
    updateMany?: OrganizationMemberUpdateManyWithWhereWithoutOrganizationInput | OrganizationMemberUpdateManyWithWhereWithoutOrganizationInput[]
    deleteMany?: OrganizationMemberScalarWhereInput | OrganizationMemberScalarWhereInput[]
  }

  export type DiscoveryCampaignUncheckedUpdateManyWithoutOrganizationNestedInput = {
    create?: XOR<DiscoveryCampaignCreateWithoutOrganizationInput, DiscoveryCampaignUncheckedCreateWithoutOrganizationInput> | DiscoveryCampaignCreateWithoutOrganizationInput[] | DiscoveryCampaignUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: DiscoveryCampaignCreateOrConnectWithoutOrganizationInput | DiscoveryCampaignCreateOrConnectWithoutOrganizationInput[]
    upsert?: DiscoveryCampaignUpsertWithWhereUniqueWithoutOrganizationInput | DiscoveryCampaignUpsertWithWhereUniqueWithoutOrganizationInput[]
    createMany?: DiscoveryCampaignCreateManyOrganizationInputEnvelope
    set?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    disconnect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    delete?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    connect?: DiscoveryCampaignWhereUniqueInput | DiscoveryCampaignWhereUniqueInput[]
    update?: DiscoveryCampaignUpdateWithWhereUniqueWithoutOrganizationInput | DiscoveryCampaignUpdateWithWhereUniqueWithoutOrganizationInput[]
    updateMany?: DiscoveryCampaignUpdateManyWithWhereWithoutOrganizationInput | DiscoveryCampaignUpdateManyWithWhereWithoutOrganizationInput[]
    deleteMany?: DiscoveryCampaignScalarWhereInput | DiscoveryCampaignScalarWhereInput[]
  }

  export type DiscoveredListingUncheckedUpdateManyWithoutOrganizationNestedInput = {
    create?: XOR<DiscoveredListingCreateWithoutOrganizationInput, DiscoveredListingUncheckedCreateWithoutOrganizationInput> | DiscoveredListingCreateWithoutOrganizationInput[] | DiscoveredListingUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: DiscoveredListingCreateOrConnectWithoutOrganizationInput | DiscoveredListingCreateOrConnectWithoutOrganizationInput[]
    upsert?: DiscoveredListingUpsertWithWhereUniqueWithoutOrganizationInput | DiscoveredListingUpsertWithWhereUniqueWithoutOrganizationInput[]
    createMany?: DiscoveredListingCreateManyOrganizationInputEnvelope
    set?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    disconnect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    delete?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    connect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    update?: DiscoveredListingUpdateWithWhereUniqueWithoutOrganizationInput | DiscoveredListingUpdateWithWhereUniqueWithoutOrganizationInput[]
    updateMany?: DiscoveredListingUpdateManyWithWhereWithoutOrganizationInput | DiscoveredListingUpdateManyWithWhereWithoutOrganizationInput[]
    deleteMany?: DiscoveredListingScalarWhereInput | DiscoveredListingScalarWhereInput[]
  }

  export type OrganizationCreateNestedOneWithoutMembersInput = {
    create?: XOR<OrganizationCreateWithoutMembersInput, OrganizationUncheckedCreateWithoutMembersInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutMembersInput
    connect?: OrganizationWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutMembershipsInput = {
    create?: XOR<UserCreateWithoutMembershipsInput, UserUncheckedCreateWithoutMembershipsInput>
    connectOrCreate?: UserCreateOrConnectWithoutMembershipsInput
    connect?: UserWhereUniqueInput
  }

  export type EnumOrganizationRoleFieldUpdateOperationsInput = {
    set?: $Enums.OrganizationRole
  }

  export type EnumOrganizationMembershipStatusFieldUpdateOperationsInput = {
    set?: $Enums.OrganizationMembershipStatus
  }

  export type OrganizationUpdateOneRequiredWithoutMembersNestedInput = {
    create?: XOR<OrganizationCreateWithoutMembersInput, OrganizationUncheckedCreateWithoutMembersInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutMembersInput
    upsert?: OrganizationUpsertWithoutMembersInput
    connect?: OrganizationWhereUniqueInput
    update?: XOR<XOR<OrganizationUpdateToOneWithWhereWithoutMembersInput, OrganizationUpdateWithoutMembersInput>, OrganizationUncheckedUpdateWithoutMembersInput>
  }

  export type UserUpdateOneRequiredWithoutMembershipsNestedInput = {
    create?: XOR<UserCreateWithoutMembershipsInput, UserUncheckedCreateWithoutMembershipsInput>
    connectOrCreate?: UserCreateOrConnectWithoutMembershipsInput
    upsert?: UserUpsertWithoutMembershipsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutMembershipsInput, UserUpdateWithoutMembershipsInput>, UserUncheckedUpdateWithoutMembershipsInput>
  }

  export type UserCreateNestedOneWithoutRefreshTokensInput = {
    create?: XOR<UserCreateWithoutRefreshTokensInput, UserUncheckedCreateWithoutRefreshTokensInput>
    connectOrCreate?: UserCreateOrConnectWithoutRefreshTokensInput
    connect?: UserWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutRefreshTokensNestedInput = {
    create?: XOR<UserCreateWithoutRefreshTokensInput, UserUncheckedCreateWithoutRefreshTokensInput>
    connectOrCreate?: UserCreateOrConnectWithoutRefreshTokensInput
    upsert?: UserUpsertWithoutRefreshTokensInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutRefreshTokensInput, UserUpdateWithoutRefreshTokensInput>, UserUncheckedUpdateWithoutRefreshTokensInput>
  }

  export type OrganizationCreateNestedOneWithoutDiscoveryCampaignsInput = {
    create?: XOR<OrganizationCreateWithoutDiscoveryCampaignsInput, OrganizationUncheckedCreateWithoutDiscoveryCampaignsInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutDiscoveryCampaignsInput
    connect?: OrganizationWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutCreatedCampaignsInput = {
    create?: XOR<UserCreateWithoutCreatedCampaignsInput, UserUncheckedCreateWithoutCreatedCampaignsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCreatedCampaignsInput
    connect?: UserWhereUniqueInput
  }

  export type DiscoveredListingCreateNestedManyWithoutCampaignInput = {
    create?: XOR<DiscoveredListingCreateWithoutCampaignInput, DiscoveredListingUncheckedCreateWithoutCampaignInput> | DiscoveredListingCreateWithoutCampaignInput[] | DiscoveredListingUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: DiscoveredListingCreateOrConnectWithoutCampaignInput | DiscoveredListingCreateOrConnectWithoutCampaignInput[]
    createMany?: DiscoveredListingCreateManyCampaignInputEnvelope
    connect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
  }

  export type DiscoveredListingUncheckedCreateNestedManyWithoutCampaignInput = {
    create?: XOR<DiscoveredListingCreateWithoutCampaignInput, DiscoveredListingUncheckedCreateWithoutCampaignInput> | DiscoveredListingCreateWithoutCampaignInput[] | DiscoveredListingUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: DiscoveredListingCreateOrConnectWithoutCampaignInput | DiscoveredListingCreateOrConnectWithoutCampaignInput[]
    createMany?: DiscoveredListingCreateManyCampaignInputEnvelope
    connect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumCampaignStatusFieldUpdateOperationsInput = {
    set?: $Enums.CampaignStatus
  }

  export type OrganizationUpdateOneRequiredWithoutDiscoveryCampaignsNestedInput = {
    create?: XOR<OrganizationCreateWithoutDiscoveryCampaignsInput, OrganizationUncheckedCreateWithoutDiscoveryCampaignsInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutDiscoveryCampaignsInput
    upsert?: OrganizationUpsertWithoutDiscoveryCampaignsInput
    connect?: OrganizationWhereUniqueInput
    update?: XOR<XOR<OrganizationUpdateToOneWithWhereWithoutDiscoveryCampaignsInput, OrganizationUpdateWithoutDiscoveryCampaignsInput>, OrganizationUncheckedUpdateWithoutDiscoveryCampaignsInput>
  }

  export type UserUpdateOneWithoutCreatedCampaignsNestedInput = {
    create?: XOR<UserCreateWithoutCreatedCampaignsInput, UserUncheckedCreateWithoutCreatedCampaignsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCreatedCampaignsInput
    upsert?: UserUpsertWithoutCreatedCampaignsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutCreatedCampaignsInput, UserUpdateWithoutCreatedCampaignsInput>, UserUncheckedUpdateWithoutCreatedCampaignsInput>
  }

  export type DiscoveredListingUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<DiscoveredListingCreateWithoutCampaignInput, DiscoveredListingUncheckedCreateWithoutCampaignInput> | DiscoveredListingCreateWithoutCampaignInput[] | DiscoveredListingUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: DiscoveredListingCreateOrConnectWithoutCampaignInput | DiscoveredListingCreateOrConnectWithoutCampaignInput[]
    upsert?: DiscoveredListingUpsertWithWhereUniqueWithoutCampaignInput | DiscoveredListingUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: DiscoveredListingCreateManyCampaignInputEnvelope
    set?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    disconnect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    delete?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    connect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    update?: DiscoveredListingUpdateWithWhereUniqueWithoutCampaignInput | DiscoveredListingUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: DiscoveredListingUpdateManyWithWhereWithoutCampaignInput | DiscoveredListingUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: DiscoveredListingScalarWhereInput | DiscoveredListingScalarWhereInput[]
  }

  export type DiscoveredListingUncheckedUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<DiscoveredListingCreateWithoutCampaignInput, DiscoveredListingUncheckedCreateWithoutCampaignInput> | DiscoveredListingCreateWithoutCampaignInput[] | DiscoveredListingUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: DiscoveredListingCreateOrConnectWithoutCampaignInput | DiscoveredListingCreateOrConnectWithoutCampaignInput[]
    upsert?: DiscoveredListingUpsertWithWhereUniqueWithoutCampaignInput | DiscoveredListingUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: DiscoveredListingCreateManyCampaignInputEnvelope
    set?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    disconnect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    delete?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    connect?: DiscoveredListingWhereUniqueInput | DiscoveredListingWhereUniqueInput[]
    update?: DiscoveredListingUpdateWithWhereUniqueWithoutCampaignInput | DiscoveredListingUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: DiscoveredListingUpdateManyWithWhereWithoutCampaignInput | DiscoveredListingUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: DiscoveredListingScalarWhereInput | DiscoveredListingScalarWhereInput[]
  }

  export type OrganizationCreateNestedOneWithoutDiscoveredListingsInput = {
    create?: XOR<OrganizationCreateWithoutDiscoveredListingsInput, OrganizationUncheckedCreateWithoutDiscoveredListingsInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutDiscoveredListingsInput
    connect?: OrganizationWhereUniqueInput
  }

  export type DiscoveryCampaignCreateNestedOneWithoutDiscoveredListingsInput = {
    create?: XOR<DiscoveryCampaignCreateWithoutDiscoveredListingsInput, DiscoveryCampaignUncheckedCreateWithoutDiscoveredListingsInput>
    connectOrCreate?: DiscoveryCampaignCreateOrConnectWithoutDiscoveredListingsInput
    connect?: DiscoveryCampaignWhereUniqueInput
  }

  export type OutreachDraftCreateNestedManyWithoutDiscoveredListingInput = {
    create?: XOR<OutreachDraftCreateWithoutDiscoveredListingInput, OutreachDraftUncheckedCreateWithoutDiscoveredListingInput> | OutreachDraftCreateWithoutDiscoveredListingInput[] | OutreachDraftUncheckedCreateWithoutDiscoveredListingInput[]
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutDiscoveredListingInput | OutreachDraftCreateOrConnectWithoutDiscoveredListingInput[]
    createMany?: OutreachDraftCreateManyDiscoveredListingInputEnvelope
    connect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
  }

  export type OutreachDraftUncheckedCreateNestedManyWithoutDiscoveredListingInput = {
    create?: XOR<OutreachDraftCreateWithoutDiscoveredListingInput, OutreachDraftUncheckedCreateWithoutDiscoveredListingInput> | OutreachDraftCreateWithoutDiscoveredListingInput[] | OutreachDraftUncheckedCreateWithoutDiscoveredListingInput[]
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutDiscoveredListingInput | OutreachDraftCreateOrConnectWithoutDiscoveredListingInput[]
    createMany?: OutreachDraftCreateManyDiscoveredListingInputEnvelope
    connect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
  }

  export type EnumDiscoverySourceTypeFieldUpdateOperationsInput = {
    set?: $Enums.DiscoverySourceType
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type OrganizationUpdateOneRequiredWithoutDiscoveredListingsNestedInput = {
    create?: XOR<OrganizationCreateWithoutDiscoveredListingsInput, OrganizationUncheckedCreateWithoutDiscoveredListingsInput>
    connectOrCreate?: OrganizationCreateOrConnectWithoutDiscoveredListingsInput
    upsert?: OrganizationUpsertWithoutDiscoveredListingsInput
    connect?: OrganizationWhereUniqueInput
    update?: XOR<XOR<OrganizationUpdateToOneWithWhereWithoutDiscoveredListingsInput, OrganizationUpdateWithoutDiscoveredListingsInput>, OrganizationUncheckedUpdateWithoutDiscoveredListingsInput>
  }

  export type DiscoveryCampaignUpdateOneRequiredWithoutDiscoveredListingsNestedInput = {
    create?: XOR<DiscoveryCampaignCreateWithoutDiscoveredListingsInput, DiscoveryCampaignUncheckedCreateWithoutDiscoveredListingsInput>
    connectOrCreate?: DiscoveryCampaignCreateOrConnectWithoutDiscoveredListingsInput
    upsert?: DiscoveryCampaignUpsertWithoutDiscoveredListingsInput
    connect?: DiscoveryCampaignWhereUniqueInput
    update?: XOR<XOR<DiscoveryCampaignUpdateToOneWithWhereWithoutDiscoveredListingsInput, DiscoveryCampaignUpdateWithoutDiscoveredListingsInput>, DiscoveryCampaignUncheckedUpdateWithoutDiscoveredListingsInput>
  }

  export type OutreachDraftUpdateManyWithoutDiscoveredListingNestedInput = {
    create?: XOR<OutreachDraftCreateWithoutDiscoveredListingInput, OutreachDraftUncheckedCreateWithoutDiscoveredListingInput> | OutreachDraftCreateWithoutDiscoveredListingInput[] | OutreachDraftUncheckedCreateWithoutDiscoveredListingInput[]
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutDiscoveredListingInput | OutreachDraftCreateOrConnectWithoutDiscoveredListingInput[]
    upsert?: OutreachDraftUpsertWithWhereUniqueWithoutDiscoveredListingInput | OutreachDraftUpsertWithWhereUniqueWithoutDiscoveredListingInput[]
    createMany?: OutreachDraftCreateManyDiscoveredListingInputEnvelope
    set?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    disconnect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    delete?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    connect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    update?: OutreachDraftUpdateWithWhereUniqueWithoutDiscoveredListingInput | OutreachDraftUpdateWithWhereUniqueWithoutDiscoveredListingInput[]
    updateMany?: OutreachDraftUpdateManyWithWhereWithoutDiscoveredListingInput | OutreachDraftUpdateManyWithWhereWithoutDiscoveredListingInput[]
    deleteMany?: OutreachDraftScalarWhereInput | OutreachDraftScalarWhereInput[]
  }

  export type OutreachDraftUncheckedUpdateManyWithoutDiscoveredListingNestedInput = {
    create?: XOR<OutreachDraftCreateWithoutDiscoveredListingInput, OutreachDraftUncheckedCreateWithoutDiscoveredListingInput> | OutreachDraftCreateWithoutDiscoveredListingInput[] | OutreachDraftUncheckedCreateWithoutDiscoveredListingInput[]
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutDiscoveredListingInput | OutreachDraftCreateOrConnectWithoutDiscoveredListingInput[]
    upsert?: OutreachDraftUpsertWithWhereUniqueWithoutDiscoveredListingInput | OutreachDraftUpsertWithWhereUniqueWithoutDiscoveredListingInput[]
    createMany?: OutreachDraftCreateManyDiscoveredListingInputEnvelope
    set?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    disconnect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    delete?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    connect?: OutreachDraftWhereUniqueInput | OutreachDraftWhereUniqueInput[]
    update?: OutreachDraftUpdateWithWhereUniqueWithoutDiscoveredListingInput | OutreachDraftUpdateWithWhereUniqueWithoutDiscoveredListingInput[]
    updateMany?: OutreachDraftUpdateManyWithWhereWithoutDiscoveredListingInput | OutreachDraftUpdateManyWithWhereWithoutDiscoveredListingInput[]
    deleteMany?: OutreachDraftScalarWhereInput | OutreachDraftScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutEmailConfigurationInput = {
    create?: XOR<UserCreateWithoutEmailConfigurationInput, UserUncheckedCreateWithoutEmailConfigurationInput>
    connectOrCreate?: UserCreateOrConnectWithoutEmailConfigurationInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutEmailConfigurationNestedInput = {
    create?: XOR<UserCreateWithoutEmailConfigurationInput, UserUncheckedCreateWithoutEmailConfigurationInput>
    connectOrCreate?: UserCreateOrConnectWithoutEmailConfigurationInput
    upsert?: UserUpsertWithoutEmailConfigurationInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutEmailConfigurationInput, UserUpdateWithoutEmailConfigurationInput>, UserUncheckedUpdateWithoutEmailConfigurationInput>
  }

  export type OutreachFollowUpCreateNestedManyWithoutOutreachDraftInput = {
    create?: XOR<OutreachFollowUpCreateWithoutOutreachDraftInput, OutreachFollowUpUncheckedCreateWithoutOutreachDraftInput> | OutreachFollowUpCreateWithoutOutreachDraftInput[] | OutreachFollowUpUncheckedCreateWithoutOutreachDraftInput[]
    connectOrCreate?: OutreachFollowUpCreateOrConnectWithoutOutreachDraftInput | OutreachFollowUpCreateOrConnectWithoutOutreachDraftInput[]
    createMany?: OutreachFollowUpCreateManyOutreachDraftInputEnvelope
    connect?: OutreachFollowUpWhereUniqueInput | OutreachFollowUpWhereUniqueInput[]
  }

  export type OutreachReplyCreateNestedManyWithoutOutreachDraftInput = {
    create?: XOR<OutreachReplyCreateWithoutOutreachDraftInput, OutreachReplyUncheckedCreateWithoutOutreachDraftInput> | OutreachReplyCreateWithoutOutreachDraftInput[] | OutreachReplyUncheckedCreateWithoutOutreachDraftInput[]
    connectOrCreate?: OutreachReplyCreateOrConnectWithoutOutreachDraftInput | OutreachReplyCreateOrConnectWithoutOutreachDraftInput[]
    createMany?: OutreachReplyCreateManyOutreachDraftInputEnvelope
    connect?: OutreachReplyWhereUniqueInput | OutreachReplyWhereUniqueInput[]
  }

  export type UserCreateNestedOneWithoutOutreachDraftsInput = {
    create?: XOR<UserCreateWithoutOutreachDraftsInput, UserUncheckedCreateWithoutOutreachDraftsInput>
    connectOrCreate?: UserCreateOrConnectWithoutOutreachDraftsInput
    connect?: UserWhereUniqueInput
  }

  export type DiscoveredListingCreateNestedOneWithoutOutreachDraftsInput = {
    create?: XOR<DiscoveredListingCreateWithoutOutreachDraftsInput, DiscoveredListingUncheckedCreateWithoutOutreachDraftsInput>
    connectOrCreate?: DiscoveredListingCreateOrConnectWithoutOutreachDraftsInput
    connect?: DiscoveredListingWhereUniqueInput
  }

  export type OutreachFollowUpUncheckedCreateNestedManyWithoutOutreachDraftInput = {
    create?: XOR<OutreachFollowUpCreateWithoutOutreachDraftInput, OutreachFollowUpUncheckedCreateWithoutOutreachDraftInput> | OutreachFollowUpCreateWithoutOutreachDraftInput[] | OutreachFollowUpUncheckedCreateWithoutOutreachDraftInput[]
    connectOrCreate?: OutreachFollowUpCreateOrConnectWithoutOutreachDraftInput | OutreachFollowUpCreateOrConnectWithoutOutreachDraftInput[]
    createMany?: OutreachFollowUpCreateManyOutreachDraftInputEnvelope
    connect?: OutreachFollowUpWhereUniqueInput | OutreachFollowUpWhereUniqueInput[]
  }

  export type OutreachReplyUncheckedCreateNestedManyWithoutOutreachDraftInput = {
    create?: XOR<OutreachReplyCreateWithoutOutreachDraftInput, OutreachReplyUncheckedCreateWithoutOutreachDraftInput> | OutreachReplyCreateWithoutOutreachDraftInput[] | OutreachReplyUncheckedCreateWithoutOutreachDraftInput[]
    connectOrCreate?: OutreachReplyCreateOrConnectWithoutOutreachDraftInput | OutreachReplyCreateOrConnectWithoutOutreachDraftInput[]
    createMany?: OutreachReplyCreateManyOutreachDraftInputEnvelope
    connect?: OutreachReplyWhereUniqueInput | OutreachReplyWhereUniqueInput[]
  }

  export type EnumOutreachDraftStatusFieldUpdateOperationsInput = {
    set?: $Enums.OutreachDraftStatus
  }

  export type OutreachFollowUpUpdateManyWithoutOutreachDraftNestedInput = {
    create?: XOR<OutreachFollowUpCreateWithoutOutreachDraftInput, OutreachFollowUpUncheckedCreateWithoutOutreachDraftInput> | OutreachFollowUpCreateWithoutOutreachDraftInput[] | OutreachFollowUpUncheckedCreateWithoutOutreachDraftInput[]
    connectOrCreate?: OutreachFollowUpCreateOrConnectWithoutOutreachDraftInput | OutreachFollowUpCreateOrConnectWithoutOutreachDraftInput[]
    upsert?: OutreachFollowUpUpsertWithWhereUniqueWithoutOutreachDraftInput | OutreachFollowUpUpsertWithWhereUniqueWithoutOutreachDraftInput[]
    createMany?: OutreachFollowUpCreateManyOutreachDraftInputEnvelope
    set?: OutreachFollowUpWhereUniqueInput | OutreachFollowUpWhereUniqueInput[]
    disconnect?: OutreachFollowUpWhereUniqueInput | OutreachFollowUpWhereUniqueInput[]
    delete?: OutreachFollowUpWhereUniqueInput | OutreachFollowUpWhereUniqueInput[]
    connect?: OutreachFollowUpWhereUniqueInput | OutreachFollowUpWhereUniqueInput[]
    update?: OutreachFollowUpUpdateWithWhereUniqueWithoutOutreachDraftInput | OutreachFollowUpUpdateWithWhereUniqueWithoutOutreachDraftInput[]
    updateMany?: OutreachFollowUpUpdateManyWithWhereWithoutOutreachDraftInput | OutreachFollowUpUpdateManyWithWhereWithoutOutreachDraftInput[]
    deleteMany?: OutreachFollowUpScalarWhereInput | OutreachFollowUpScalarWhereInput[]
  }

  export type OutreachReplyUpdateManyWithoutOutreachDraftNestedInput = {
    create?: XOR<OutreachReplyCreateWithoutOutreachDraftInput, OutreachReplyUncheckedCreateWithoutOutreachDraftInput> | OutreachReplyCreateWithoutOutreachDraftInput[] | OutreachReplyUncheckedCreateWithoutOutreachDraftInput[]
    connectOrCreate?: OutreachReplyCreateOrConnectWithoutOutreachDraftInput | OutreachReplyCreateOrConnectWithoutOutreachDraftInput[]
    upsert?: OutreachReplyUpsertWithWhereUniqueWithoutOutreachDraftInput | OutreachReplyUpsertWithWhereUniqueWithoutOutreachDraftInput[]
    createMany?: OutreachReplyCreateManyOutreachDraftInputEnvelope
    set?: OutreachReplyWhereUniqueInput | OutreachReplyWhereUniqueInput[]
    disconnect?: OutreachReplyWhereUniqueInput | OutreachReplyWhereUniqueInput[]
    delete?: OutreachReplyWhereUniqueInput | OutreachReplyWhereUniqueInput[]
    connect?: OutreachReplyWhereUniqueInput | OutreachReplyWhereUniqueInput[]
    update?: OutreachReplyUpdateWithWhereUniqueWithoutOutreachDraftInput | OutreachReplyUpdateWithWhereUniqueWithoutOutreachDraftInput[]
    updateMany?: OutreachReplyUpdateManyWithWhereWithoutOutreachDraftInput | OutreachReplyUpdateManyWithWhereWithoutOutreachDraftInput[]
    deleteMany?: OutreachReplyScalarWhereInput | OutreachReplyScalarWhereInput[]
  }

  export type UserUpdateOneRequiredWithoutOutreachDraftsNestedInput = {
    create?: XOR<UserCreateWithoutOutreachDraftsInput, UserUncheckedCreateWithoutOutreachDraftsInput>
    connectOrCreate?: UserCreateOrConnectWithoutOutreachDraftsInput
    upsert?: UserUpsertWithoutOutreachDraftsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutOutreachDraftsInput, UserUpdateWithoutOutreachDraftsInput>, UserUncheckedUpdateWithoutOutreachDraftsInput>
  }

  export type DiscoveredListingUpdateOneRequiredWithoutOutreachDraftsNestedInput = {
    create?: XOR<DiscoveredListingCreateWithoutOutreachDraftsInput, DiscoveredListingUncheckedCreateWithoutOutreachDraftsInput>
    connectOrCreate?: DiscoveredListingCreateOrConnectWithoutOutreachDraftsInput
    upsert?: DiscoveredListingUpsertWithoutOutreachDraftsInput
    connect?: DiscoveredListingWhereUniqueInput
    update?: XOR<XOR<DiscoveredListingUpdateToOneWithWhereWithoutOutreachDraftsInput, DiscoveredListingUpdateWithoutOutreachDraftsInput>, DiscoveredListingUncheckedUpdateWithoutOutreachDraftsInput>
  }

  export type OutreachFollowUpUncheckedUpdateManyWithoutOutreachDraftNestedInput = {
    create?: XOR<OutreachFollowUpCreateWithoutOutreachDraftInput, OutreachFollowUpUncheckedCreateWithoutOutreachDraftInput> | OutreachFollowUpCreateWithoutOutreachDraftInput[] | OutreachFollowUpUncheckedCreateWithoutOutreachDraftInput[]
    connectOrCreate?: OutreachFollowUpCreateOrConnectWithoutOutreachDraftInput | OutreachFollowUpCreateOrConnectWithoutOutreachDraftInput[]
    upsert?: OutreachFollowUpUpsertWithWhereUniqueWithoutOutreachDraftInput | OutreachFollowUpUpsertWithWhereUniqueWithoutOutreachDraftInput[]
    createMany?: OutreachFollowUpCreateManyOutreachDraftInputEnvelope
    set?: OutreachFollowUpWhereUniqueInput | OutreachFollowUpWhereUniqueInput[]
    disconnect?: OutreachFollowUpWhereUniqueInput | OutreachFollowUpWhereUniqueInput[]
    delete?: OutreachFollowUpWhereUniqueInput | OutreachFollowUpWhereUniqueInput[]
    connect?: OutreachFollowUpWhereUniqueInput | OutreachFollowUpWhereUniqueInput[]
    update?: OutreachFollowUpUpdateWithWhereUniqueWithoutOutreachDraftInput | OutreachFollowUpUpdateWithWhereUniqueWithoutOutreachDraftInput[]
    updateMany?: OutreachFollowUpUpdateManyWithWhereWithoutOutreachDraftInput | OutreachFollowUpUpdateManyWithWhereWithoutOutreachDraftInput[]
    deleteMany?: OutreachFollowUpScalarWhereInput | OutreachFollowUpScalarWhereInput[]
  }

  export type OutreachReplyUncheckedUpdateManyWithoutOutreachDraftNestedInput = {
    create?: XOR<OutreachReplyCreateWithoutOutreachDraftInput, OutreachReplyUncheckedCreateWithoutOutreachDraftInput> | OutreachReplyCreateWithoutOutreachDraftInput[] | OutreachReplyUncheckedCreateWithoutOutreachDraftInput[]
    connectOrCreate?: OutreachReplyCreateOrConnectWithoutOutreachDraftInput | OutreachReplyCreateOrConnectWithoutOutreachDraftInput[]
    upsert?: OutreachReplyUpsertWithWhereUniqueWithoutOutreachDraftInput | OutreachReplyUpsertWithWhereUniqueWithoutOutreachDraftInput[]
    createMany?: OutreachReplyCreateManyOutreachDraftInputEnvelope
    set?: OutreachReplyWhereUniqueInput | OutreachReplyWhereUniqueInput[]
    disconnect?: OutreachReplyWhereUniqueInput | OutreachReplyWhereUniqueInput[]
    delete?: OutreachReplyWhereUniqueInput | OutreachReplyWhereUniqueInput[]
    connect?: OutreachReplyWhereUniqueInput | OutreachReplyWhereUniqueInput[]
    update?: OutreachReplyUpdateWithWhereUniqueWithoutOutreachDraftInput | OutreachReplyUpdateWithWhereUniqueWithoutOutreachDraftInput[]
    updateMany?: OutreachReplyUpdateManyWithWhereWithoutOutreachDraftInput | OutreachReplyUpdateManyWithWhereWithoutOutreachDraftInput[]
    deleteMany?: OutreachReplyScalarWhereInput | OutreachReplyScalarWhereInput[]
  }

  export type OutreachDraftCreateNestedOneWithoutFollowUpsInput = {
    create?: XOR<OutreachDraftCreateWithoutFollowUpsInput, OutreachDraftUncheckedCreateWithoutFollowUpsInput>
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutFollowUpsInput
    connect?: OutreachDraftWhereUniqueInput
  }

  export type OutreachDraftUpdateOneRequiredWithoutFollowUpsNestedInput = {
    create?: XOR<OutreachDraftCreateWithoutFollowUpsInput, OutreachDraftUncheckedCreateWithoutFollowUpsInput>
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutFollowUpsInput
    upsert?: OutreachDraftUpsertWithoutFollowUpsInput
    connect?: OutreachDraftWhereUniqueInput
    update?: XOR<XOR<OutreachDraftUpdateToOneWithWhereWithoutFollowUpsInput, OutreachDraftUpdateWithoutFollowUpsInput>, OutreachDraftUncheckedUpdateWithoutFollowUpsInput>
  }

  export type OutreachDraftCreateNestedOneWithoutRepliesInput = {
    create?: XOR<OutreachDraftCreateWithoutRepliesInput, OutreachDraftUncheckedCreateWithoutRepliesInput>
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutRepliesInput
    connect?: OutreachDraftWhereUniqueInput
  }

  export type OutreachDraftUpdateOneRequiredWithoutRepliesNestedInput = {
    create?: XOR<OutreachDraftCreateWithoutRepliesInput, OutreachDraftUncheckedCreateWithoutRepliesInput>
    connectOrCreate?: OutreachDraftCreateOrConnectWithoutRepliesInput
    upsert?: OutreachDraftUpsertWithoutRepliesInput
    connect?: OutreachDraftWhereUniqueInput
    update?: XOR<XOR<OutreachDraftUpdateToOneWithWhereWithoutRepliesInput, OutreachDraftUpdateWithoutRepliesInput>, OutreachDraftUncheckedUpdateWithoutRepliesInput>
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

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedEnumUserStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | EnumUserStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUserStatusFilter<$PrismaModel> | $Enums.UserStatus
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedEnumUserStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | EnumUserStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUserStatusWithAggregatesFilter<$PrismaModel> | $Enums.UserStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserStatusFilter<$PrismaModel>
    _max?: NestedEnumUserStatusFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type NestedEnumOrganizationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationStatus | EnumOrganizationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationStatus[] | ListEnumOrganizationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationStatus[] | ListEnumOrganizationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationStatusFilter<$PrismaModel> | $Enums.OrganizationStatus
  }

  export type NestedEnumOrganizationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationStatus | EnumOrganizationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationStatus[] | ListEnumOrganizationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationStatus[] | ListEnumOrganizationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrganizationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrganizationStatusFilter<$PrismaModel>
    _max?: NestedEnumOrganizationStatusFilter<$PrismaModel>
  }

  export type NestedEnumOrganizationRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationRole | EnumOrganizationRoleFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationRole[] | ListEnumOrganizationRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationRole[] | ListEnumOrganizationRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationRoleFilter<$PrismaModel> | $Enums.OrganizationRole
  }

  export type NestedEnumOrganizationMembershipStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationMembershipStatus | EnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationMembershipStatus[] | ListEnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationMembershipStatus[] | ListEnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationMembershipStatusFilter<$PrismaModel> | $Enums.OrganizationMembershipStatus
  }

  export type NestedEnumOrganizationRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationRole | EnumOrganizationRoleFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationRole[] | ListEnumOrganizationRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationRole[] | ListEnumOrganizationRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationRoleWithAggregatesFilter<$PrismaModel> | $Enums.OrganizationRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrganizationRoleFilter<$PrismaModel>
    _max?: NestedEnumOrganizationRoleFilter<$PrismaModel>
  }

  export type NestedEnumOrganizationMembershipStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrganizationMembershipStatus | EnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrganizationMembershipStatus[] | ListEnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrganizationMembershipStatus[] | ListEnumOrganizationMembershipStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrganizationMembershipStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrganizationMembershipStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrganizationMembershipStatusFilter<$PrismaModel>
    _max?: NestedEnumOrganizationMembershipStatusFilter<$PrismaModel>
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

  export type NestedEnumCampaignStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignStatus | EnumCampaignStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignStatusFilter<$PrismaModel> | $Enums.CampaignStatus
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

  export type NestedEnumCampaignStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignStatus | EnumCampaignStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignStatusWithAggregatesFilter<$PrismaModel> | $Enums.CampaignStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCampaignStatusFilter<$PrismaModel>
    _max?: NestedEnumCampaignStatusFilter<$PrismaModel>
  }

  export type NestedEnumDiscoverySourceTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscoverySourceType | EnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DiscoverySourceType[] | ListEnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscoverySourceType[] | ListEnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscoverySourceTypeFilter<$PrismaModel> | $Enums.DiscoverySourceType
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumDiscoverySourceTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DiscoverySourceType | EnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DiscoverySourceType[] | ListEnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DiscoverySourceType[] | ListEnumDiscoverySourceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDiscoverySourceTypeWithAggregatesFilter<$PrismaModel> | $Enums.DiscoverySourceType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDiscoverySourceTypeFilter<$PrismaModel>
    _max?: NestedEnumDiscoverySourceTypeFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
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

  export type NestedEnumOutreachDraftStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OutreachDraftStatus | EnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutreachDraftStatus[] | ListEnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutreachDraftStatus[] | ListEnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutreachDraftStatusFilter<$PrismaModel> | $Enums.OutreachDraftStatus
  }

  export type NestedEnumOutreachDraftStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OutreachDraftStatus | EnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutreachDraftStatus[] | ListEnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutreachDraftStatus[] | ListEnumOutreachDraftStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutreachDraftStatusWithAggregatesFilter<$PrismaModel> | $Enums.OutreachDraftStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOutreachDraftStatusFilter<$PrismaModel>
    _max?: NestedEnumOutreachDraftStatusFilter<$PrismaModel>
  }

  export type OrganizationMemberCreateWithoutUserInput = {
    id?: string
    role?: $Enums.OrganizationRole
    status?: $Enums.OrganizationMembershipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    organization: OrganizationCreateNestedOneWithoutMembersInput
  }

  export type OrganizationMemberUncheckedCreateWithoutUserInput = {
    id?: string
    organizationId: string
    role?: $Enums.OrganizationRole
    status?: $Enums.OrganizationMembershipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrganizationMemberCreateOrConnectWithoutUserInput = {
    where: OrganizationMemberWhereUniqueInput
    create: XOR<OrganizationMemberCreateWithoutUserInput, OrganizationMemberUncheckedCreateWithoutUserInput>
  }

  export type OrganizationMemberCreateManyUserInputEnvelope = {
    data: OrganizationMemberCreateManyUserInput | OrganizationMemberCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type RefreshTokenCreateWithoutUserInput = {
    id?: string
    tokenHash: string
    familyId: string
    expiresAt: Date | string
    createdAt?: Date | string
    revokedAt?: Date | string | null
  }

  export type RefreshTokenUncheckedCreateWithoutUserInput = {
    id?: string
    tokenHash: string
    familyId: string
    expiresAt: Date | string
    createdAt?: Date | string
    revokedAt?: Date | string | null
  }

  export type RefreshTokenCreateOrConnectWithoutUserInput = {
    where: RefreshTokenWhereUniqueInput
    create: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput>
  }

  export type RefreshTokenCreateManyUserInputEnvelope = {
    data: RefreshTokenCreateManyUserInput | RefreshTokenCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type DiscoveryCampaignCreateWithoutCreatedByInput = {
    id?: string
    name: string
    query: string
    location?: string | null
    niche?: string | null
    maxResults?: number
    resultsCount?: number
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    status?: $Enums.CampaignStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    organization: OrganizationCreateNestedOneWithoutDiscoveryCampaignsInput
    discoveredListings?: DiscoveredListingCreateNestedManyWithoutCampaignInput
  }

  export type DiscoveryCampaignUncheckedCreateWithoutCreatedByInput = {
    id?: string
    organizationId: string
    name: string
    query: string
    location?: string | null
    niche?: string | null
    maxResults?: number
    resultsCount?: number
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    status?: $Enums.CampaignStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    discoveredListings?: DiscoveredListingUncheckedCreateNestedManyWithoutCampaignInput
  }

  export type DiscoveryCampaignCreateOrConnectWithoutCreatedByInput = {
    where: DiscoveryCampaignWhereUniqueInput
    create: XOR<DiscoveryCampaignCreateWithoutCreatedByInput, DiscoveryCampaignUncheckedCreateWithoutCreatedByInput>
  }

  export type DiscoveryCampaignCreateManyCreatedByInputEnvelope = {
    data: DiscoveryCampaignCreateManyCreatedByInput | DiscoveryCampaignCreateManyCreatedByInput[]
    skipDuplicates?: boolean
  }

  export type UserEmailConfigurationCreateWithoutUserInput = {
    id?: string
    fromName?: string | null
    fromEmail: string
    replyToEmail?: string | null
    host: string
    port: number
    secure?: boolean
    username: string
    encryptedSecret: string
    isVerified?: boolean
    lastVerifiedAt?: Date | string | null
    dailySendLimit?: number
    imapHost?: string | null
    imapPort?: number | null
    imapSecure?: boolean
    lastReplySyncAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserEmailConfigurationUncheckedCreateWithoutUserInput = {
    id?: string
    fromName?: string | null
    fromEmail: string
    replyToEmail?: string | null
    host: string
    port: number
    secure?: boolean
    username: string
    encryptedSecret: string
    isVerified?: boolean
    lastVerifiedAt?: Date | string | null
    dailySendLimit?: number
    imapHost?: string | null
    imapPort?: number | null
    imapSecure?: boolean
    lastReplySyncAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserEmailConfigurationCreateOrConnectWithoutUserInput = {
    where: UserEmailConfigurationWhereUniqueInput
    create: XOR<UserEmailConfigurationCreateWithoutUserInput, UserEmailConfigurationUncheckedCreateWithoutUserInput>
  }

  export type OutreachDraftCreateWithoutUserInput = {
    id?: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    followUps?: OutreachFollowUpCreateNestedManyWithoutOutreachDraftInput
    replies?: OutreachReplyCreateNestedManyWithoutOutreachDraftInput
    discoveredListing: DiscoveredListingCreateNestedOneWithoutOutreachDraftsInput
  }

  export type OutreachDraftUncheckedCreateWithoutUserInput = {
    id?: string
    discoveredListingId: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    followUps?: OutreachFollowUpUncheckedCreateNestedManyWithoutOutreachDraftInput
    replies?: OutreachReplyUncheckedCreateNestedManyWithoutOutreachDraftInput
  }

  export type OutreachDraftCreateOrConnectWithoutUserInput = {
    where: OutreachDraftWhereUniqueInput
    create: XOR<OutreachDraftCreateWithoutUserInput, OutreachDraftUncheckedCreateWithoutUserInput>
  }

  export type OutreachDraftCreateManyUserInputEnvelope = {
    data: OutreachDraftCreateManyUserInput | OutreachDraftCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type OrganizationMemberUpsertWithWhereUniqueWithoutUserInput = {
    where: OrganizationMemberWhereUniqueInput
    update: XOR<OrganizationMemberUpdateWithoutUserInput, OrganizationMemberUncheckedUpdateWithoutUserInput>
    create: XOR<OrganizationMemberCreateWithoutUserInput, OrganizationMemberUncheckedCreateWithoutUserInput>
  }

  export type OrganizationMemberUpdateWithWhereUniqueWithoutUserInput = {
    where: OrganizationMemberWhereUniqueInput
    data: XOR<OrganizationMemberUpdateWithoutUserInput, OrganizationMemberUncheckedUpdateWithoutUserInput>
  }

  export type OrganizationMemberUpdateManyWithWhereWithoutUserInput = {
    where: OrganizationMemberScalarWhereInput
    data: XOR<OrganizationMemberUpdateManyMutationInput, OrganizationMemberUncheckedUpdateManyWithoutUserInput>
  }

  export type OrganizationMemberScalarWhereInput = {
    AND?: OrganizationMemberScalarWhereInput | OrganizationMemberScalarWhereInput[]
    OR?: OrganizationMemberScalarWhereInput[]
    NOT?: OrganizationMemberScalarWhereInput | OrganizationMemberScalarWhereInput[]
    id?: StringFilter<"OrganizationMember"> | string
    organizationId?: StringFilter<"OrganizationMember"> | string
    userId?: StringFilter<"OrganizationMember"> | string
    role?: EnumOrganizationRoleFilter<"OrganizationMember"> | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFilter<"OrganizationMember"> | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFilter<"OrganizationMember"> | Date | string
    updatedAt?: DateTimeFilter<"OrganizationMember"> | Date | string
  }

  export type RefreshTokenUpsertWithWhereUniqueWithoutUserInput = {
    where: RefreshTokenWhereUniqueInput
    update: XOR<RefreshTokenUpdateWithoutUserInput, RefreshTokenUncheckedUpdateWithoutUserInput>
    create: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput>
  }

  export type RefreshTokenUpdateWithWhereUniqueWithoutUserInput = {
    where: RefreshTokenWhereUniqueInput
    data: XOR<RefreshTokenUpdateWithoutUserInput, RefreshTokenUncheckedUpdateWithoutUserInput>
  }

  export type RefreshTokenUpdateManyWithWhereWithoutUserInput = {
    where: RefreshTokenScalarWhereInput
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyWithoutUserInput>
  }

  export type RefreshTokenScalarWhereInput = {
    AND?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
    OR?: RefreshTokenScalarWhereInput[]
    NOT?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
    id?: StringFilter<"RefreshToken"> | string
    userId?: StringFilter<"RefreshToken"> | string
    tokenHash?: StringFilter<"RefreshToken"> | string
    familyId?: StringFilter<"RefreshToken"> | string
    expiresAt?: DateTimeFilter<"RefreshToken"> | Date | string
    createdAt?: DateTimeFilter<"RefreshToken"> | Date | string
    revokedAt?: DateTimeNullableFilter<"RefreshToken"> | Date | string | null
  }

  export type DiscoveryCampaignUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: DiscoveryCampaignWhereUniqueInput
    update: XOR<DiscoveryCampaignUpdateWithoutCreatedByInput, DiscoveryCampaignUncheckedUpdateWithoutCreatedByInput>
    create: XOR<DiscoveryCampaignCreateWithoutCreatedByInput, DiscoveryCampaignUncheckedCreateWithoutCreatedByInput>
  }

  export type DiscoveryCampaignUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: DiscoveryCampaignWhereUniqueInput
    data: XOR<DiscoveryCampaignUpdateWithoutCreatedByInput, DiscoveryCampaignUncheckedUpdateWithoutCreatedByInput>
  }

  export type DiscoveryCampaignUpdateManyWithWhereWithoutCreatedByInput = {
    where: DiscoveryCampaignScalarWhereInput
    data: XOR<DiscoveryCampaignUpdateManyMutationInput, DiscoveryCampaignUncheckedUpdateManyWithoutCreatedByInput>
  }

  export type DiscoveryCampaignScalarWhereInput = {
    AND?: DiscoveryCampaignScalarWhereInput | DiscoveryCampaignScalarWhereInput[]
    OR?: DiscoveryCampaignScalarWhereInput[]
    NOT?: DiscoveryCampaignScalarWhereInput | DiscoveryCampaignScalarWhereInput[]
    id?: StringFilter<"DiscoveryCampaign"> | string
    organizationId?: StringFilter<"DiscoveryCampaign"> | string
    createdById?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    name?: StringFilter<"DiscoveryCampaign"> | string
    query?: StringFilter<"DiscoveryCampaign"> | string
    location?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    niche?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    maxResults?: IntFilter<"DiscoveryCampaign"> | number
    resultsCount?: IntFilter<"DiscoveryCampaign"> | number
    errorMessage?: StringNullableFilter<"DiscoveryCampaign"> | string | null
    startedAt?: DateTimeNullableFilter<"DiscoveryCampaign"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"DiscoveryCampaign"> | Date | string | null
    status?: EnumCampaignStatusFilter<"DiscoveryCampaign"> | $Enums.CampaignStatus
    createdAt?: DateTimeFilter<"DiscoveryCampaign"> | Date | string
    updatedAt?: DateTimeFilter<"DiscoveryCampaign"> | Date | string
  }

  export type UserEmailConfigurationUpsertWithoutUserInput = {
    update: XOR<UserEmailConfigurationUpdateWithoutUserInput, UserEmailConfigurationUncheckedUpdateWithoutUserInput>
    create: XOR<UserEmailConfigurationCreateWithoutUserInput, UserEmailConfigurationUncheckedCreateWithoutUserInput>
    where?: UserEmailConfigurationWhereInput
  }

  export type UserEmailConfigurationUpdateToOneWithWhereWithoutUserInput = {
    where?: UserEmailConfigurationWhereInput
    data: XOR<UserEmailConfigurationUpdateWithoutUserInput, UserEmailConfigurationUncheckedUpdateWithoutUserInput>
  }

  export type UserEmailConfigurationUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromName?: NullableStringFieldUpdateOperationsInput | string | null
    fromEmail?: StringFieldUpdateOperationsInput | string
    replyToEmail?: NullableStringFieldUpdateOperationsInput | string | null
    host?: StringFieldUpdateOperationsInput | string
    port?: IntFieldUpdateOperationsInput | number
    secure?: BoolFieldUpdateOperationsInput | boolean
    username?: StringFieldUpdateOperationsInput | string
    encryptedSecret?: StringFieldUpdateOperationsInput | string
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    lastVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailySendLimit?: IntFieldUpdateOperationsInput | number
    imapHost?: NullableStringFieldUpdateOperationsInput | string | null
    imapPort?: NullableIntFieldUpdateOperationsInput | number | null
    imapSecure?: BoolFieldUpdateOperationsInput | boolean
    lastReplySyncAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserEmailConfigurationUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromName?: NullableStringFieldUpdateOperationsInput | string | null
    fromEmail?: StringFieldUpdateOperationsInput | string
    replyToEmail?: NullableStringFieldUpdateOperationsInput | string | null
    host?: StringFieldUpdateOperationsInput | string
    port?: IntFieldUpdateOperationsInput | number
    secure?: BoolFieldUpdateOperationsInput | boolean
    username?: StringFieldUpdateOperationsInput | string
    encryptedSecret?: StringFieldUpdateOperationsInput | string
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    lastVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailySendLimit?: IntFieldUpdateOperationsInput | number
    imapHost?: NullableStringFieldUpdateOperationsInput | string | null
    imapPort?: NullableIntFieldUpdateOperationsInput | number | null
    imapSecure?: BoolFieldUpdateOperationsInput | boolean
    lastReplySyncAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachDraftUpsertWithWhereUniqueWithoutUserInput = {
    where: OutreachDraftWhereUniqueInput
    update: XOR<OutreachDraftUpdateWithoutUserInput, OutreachDraftUncheckedUpdateWithoutUserInput>
    create: XOR<OutreachDraftCreateWithoutUserInput, OutreachDraftUncheckedCreateWithoutUserInput>
  }

  export type OutreachDraftUpdateWithWhereUniqueWithoutUserInput = {
    where: OutreachDraftWhereUniqueInput
    data: XOR<OutreachDraftUpdateWithoutUserInput, OutreachDraftUncheckedUpdateWithoutUserInput>
  }

  export type OutreachDraftUpdateManyWithWhereWithoutUserInput = {
    where: OutreachDraftScalarWhereInput
    data: XOR<OutreachDraftUpdateManyMutationInput, OutreachDraftUncheckedUpdateManyWithoutUserInput>
  }

  export type OutreachDraftScalarWhereInput = {
    AND?: OutreachDraftScalarWhereInput | OutreachDraftScalarWhereInput[]
    OR?: OutreachDraftScalarWhereInput[]
    NOT?: OutreachDraftScalarWhereInput | OutreachDraftScalarWhereInput[]
    id?: StringFilter<"OutreachDraft"> | string
    userId?: StringFilter<"OutreachDraft"> | string
    discoveredListingId?: StringFilter<"OutreachDraft"> | string
    recipientEmail?: StringFilter<"OutreachDraft"> | string
    recipientName?: StringNullableFilter<"OutreachDraft"> | string | null
    subject?: StringFilter<"OutreachDraft"> | string
    body?: StringFilter<"OutreachDraft"> | string
    auditSummary?: JsonNullableFilter<"OutreachDraft">
    status?: EnumOutreachDraftStatusFilter<"OutreachDraft"> | $Enums.OutreachDraftStatus
    sentAt?: DateTimeNullableFilter<"OutreachDraft"> | Date | string | null
    messageId?: StringNullableFilter<"OutreachDraft"> | string | null
    repliedAt?: DateTimeNullableFilter<"OutreachDraft"> | Date | string | null
    errorMessage?: StringNullableFilter<"OutreachDraft"> | string | null
    createdAt?: DateTimeFilter<"OutreachDraft"> | Date | string
    updatedAt?: DateTimeFilter<"OutreachDraft"> | Date | string
  }

  export type OrganizationMemberCreateWithoutOrganizationInput = {
    id?: string
    role?: $Enums.OrganizationRole
    status?: $Enums.OrganizationMembershipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutMembershipsInput
  }

  export type OrganizationMemberUncheckedCreateWithoutOrganizationInput = {
    id?: string
    userId: string
    role?: $Enums.OrganizationRole
    status?: $Enums.OrganizationMembershipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrganizationMemberCreateOrConnectWithoutOrganizationInput = {
    where: OrganizationMemberWhereUniqueInput
    create: XOR<OrganizationMemberCreateWithoutOrganizationInput, OrganizationMemberUncheckedCreateWithoutOrganizationInput>
  }

  export type OrganizationMemberCreateManyOrganizationInputEnvelope = {
    data: OrganizationMemberCreateManyOrganizationInput | OrganizationMemberCreateManyOrganizationInput[]
    skipDuplicates?: boolean
  }

  export type DiscoveryCampaignCreateWithoutOrganizationInput = {
    id?: string
    name: string
    query: string
    location?: string | null
    niche?: string | null
    maxResults?: number
    resultsCount?: number
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    status?: $Enums.CampaignStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: UserCreateNestedOneWithoutCreatedCampaignsInput
    discoveredListings?: DiscoveredListingCreateNestedManyWithoutCampaignInput
  }

  export type DiscoveryCampaignUncheckedCreateWithoutOrganizationInput = {
    id?: string
    createdById?: string | null
    name: string
    query: string
    location?: string | null
    niche?: string | null
    maxResults?: number
    resultsCount?: number
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    status?: $Enums.CampaignStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    discoveredListings?: DiscoveredListingUncheckedCreateNestedManyWithoutCampaignInput
  }

  export type DiscoveryCampaignCreateOrConnectWithoutOrganizationInput = {
    where: DiscoveryCampaignWhereUniqueInput
    create: XOR<DiscoveryCampaignCreateWithoutOrganizationInput, DiscoveryCampaignUncheckedCreateWithoutOrganizationInput>
  }

  export type DiscoveryCampaignCreateManyOrganizationInputEnvelope = {
    data: DiscoveryCampaignCreateManyOrganizationInput | DiscoveryCampaignCreateManyOrganizationInput[]
    skipDuplicates?: boolean
  }

  export type DiscoveredListingCreateWithoutOrganizationInput = {
    id?: string
    businessName: string
    websiteUrl?: string | null
    normalizedDomain?: string | null
    sourceType?: $Enums.DiscoverySourceType
    sourceName?: string | null
    directoryUrl?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    rating?: number | null
    reviewCount?: number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    campaign: DiscoveryCampaignCreateNestedOneWithoutDiscoveredListingsInput
    outreachDrafts?: OutreachDraftCreateNestedManyWithoutDiscoveredListingInput
  }

  export type DiscoveredListingUncheckedCreateWithoutOrganizationInput = {
    id?: string
    campaignId: string
    businessName: string
    websiteUrl?: string | null
    normalizedDomain?: string | null
    sourceType?: $Enums.DiscoverySourceType
    sourceName?: string | null
    directoryUrl?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    rating?: number | null
    reviewCount?: number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    outreachDrafts?: OutreachDraftUncheckedCreateNestedManyWithoutDiscoveredListingInput
  }

  export type DiscoveredListingCreateOrConnectWithoutOrganizationInput = {
    where: DiscoveredListingWhereUniqueInput
    create: XOR<DiscoveredListingCreateWithoutOrganizationInput, DiscoveredListingUncheckedCreateWithoutOrganizationInput>
  }

  export type DiscoveredListingCreateManyOrganizationInputEnvelope = {
    data: DiscoveredListingCreateManyOrganizationInput | DiscoveredListingCreateManyOrganizationInput[]
    skipDuplicates?: boolean
  }

  export type OrganizationMemberUpsertWithWhereUniqueWithoutOrganizationInput = {
    where: OrganizationMemberWhereUniqueInput
    update: XOR<OrganizationMemberUpdateWithoutOrganizationInput, OrganizationMemberUncheckedUpdateWithoutOrganizationInput>
    create: XOR<OrganizationMemberCreateWithoutOrganizationInput, OrganizationMemberUncheckedCreateWithoutOrganizationInput>
  }

  export type OrganizationMemberUpdateWithWhereUniqueWithoutOrganizationInput = {
    where: OrganizationMemberWhereUniqueInput
    data: XOR<OrganizationMemberUpdateWithoutOrganizationInput, OrganizationMemberUncheckedUpdateWithoutOrganizationInput>
  }

  export type OrganizationMemberUpdateManyWithWhereWithoutOrganizationInput = {
    where: OrganizationMemberScalarWhereInput
    data: XOR<OrganizationMemberUpdateManyMutationInput, OrganizationMemberUncheckedUpdateManyWithoutOrganizationInput>
  }

  export type DiscoveryCampaignUpsertWithWhereUniqueWithoutOrganizationInput = {
    where: DiscoveryCampaignWhereUniqueInput
    update: XOR<DiscoveryCampaignUpdateWithoutOrganizationInput, DiscoveryCampaignUncheckedUpdateWithoutOrganizationInput>
    create: XOR<DiscoveryCampaignCreateWithoutOrganizationInput, DiscoveryCampaignUncheckedCreateWithoutOrganizationInput>
  }

  export type DiscoveryCampaignUpdateWithWhereUniqueWithoutOrganizationInput = {
    where: DiscoveryCampaignWhereUniqueInput
    data: XOR<DiscoveryCampaignUpdateWithoutOrganizationInput, DiscoveryCampaignUncheckedUpdateWithoutOrganizationInput>
  }

  export type DiscoveryCampaignUpdateManyWithWhereWithoutOrganizationInput = {
    where: DiscoveryCampaignScalarWhereInput
    data: XOR<DiscoveryCampaignUpdateManyMutationInput, DiscoveryCampaignUncheckedUpdateManyWithoutOrganizationInput>
  }

  export type DiscoveredListingUpsertWithWhereUniqueWithoutOrganizationInput = {
    where: DiscoveredListingWhereUniqueInput
    update: XOR<DiscoveredListingUpdateWithoutOrganizationInput, DiscoveredListingUncheckedUpdateWithoutOrganizationInput>
    create: XOR<DiscoveredListingCreateWithoutOrganizationInput, DiscoveredListingUncheckedCreateWithoutOrganizationInput>
  }

  export type DiscoveredListingUpdateWithWhereUniqueWithoutOrganizationInput = {
    where: DiscoveredListingWhereUniqueInput
    data: XOR<DiscoveredListingUpdateWithoutOrganizationInput, DiscoveredListingUncheckedUpdateWithoutOrganizationInput>
  }

  export type DiscoveredListingUpdateManyWithWhereWithoutOrganizationInput = {
    where: DiscoveredListingScalarWhereInput
    data: XOR<DiscoveredListingUpdateManyMutationInput, DiscoveredListingUncheckedUpdateManyWithoutOrganizationInput>
  }

  export type DiscoveredListingScalarWhereInput = {
    AND?: DiscoveredListingScalarWhereInput | DiscoveredListingScalarWhereInput[]
    OR?: DiscoveredListingScalarWhereInput[]
    NOT?: DiscoveredListingScalarWhereInput | DiscoveredListingScalarWhereInput[]
    id?: StringFilter<"DiscoveredListing"> | string
    organizationId?: StringFilter<"DiscoveredListing"> | string
    campaignId?: StringFilter<"DiscoveredListing"> | string
    businessName?: StringFilter<"DiscoveredListing"> | string
    websiteUrl?: StringNullableFilter<"DiscoveredListing"> | string | null
    normalizedDomain?: StringNullableFilter<"DiscoveredListing"> | string | null
    sourceType?: EnumDiscoverySourceTypeFilter<"DiscoveredListing"> | $Enums.DiscoverySourceType
    sourceName?: StringNullableFilter<"DiscoveredListing"> | string | null
    directoryUrl?: StringNullableFilter<"DiscoveredListing"> | string | null
    email?: StringNullableFilter<"DiscoveredListing"> | string | null
    phone?: StringNullableFilter<"DiscoveredListing"> | string | null
    address?: StringNullableFilter<"DiscoveredListing"> | string | null
    rating?: FloatNullableFilter<"DiscoveredListing"> | number | null
    reviewCount?: IntNullableFilter<"DiscoveredListing"> | number | null
    rawPayload?: JsonNullableFilter<"DiscoveredListing">
    createdAt?: DateTimeFilter<"DiscoveredListing"> | Date | string
    updatedAt?: DateTimeFilter<"DiscoveredListing"> | Date | string
  }

  export type OrganizationCreateWithoutMembersInput = {
    id?: string
    name: string
    slug: string
    status?: $Enums.OrganizationStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    discoveryCampaigns?: DiscoveryCampaignCreateNestedManyWithoutOrganizationInput
    discoveredListings?: DiscoveredListingCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationUncheckedCreateWithoutMembersInput = {
    id?: string
    name: string
    slug: string
    status?: $Enums.OrganizationStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    discoveryCampaigns?: DiscoveryCampaignUncheckedCreateNestedManyWithoutOrganizationInput
    discoveredListings?: DiscoveredListingUncheckedCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationCreateOrConnectWithoutMembersInput = {
    where: OrganizationWhereUniqueInput
    create: XOR<OrganizationCreateWithoutMembersInput, OrganizationUncheckedCreateWithoutMembersInput>
  }

  export type UserCreateWithoutMembershipsInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    createdCampaigns?: DiscoveryCampaignCreateNestedManyWithoutCreatedByInput
    emailConfiguration?: UserEmailConfigurationCreateNestedOneWithoutUserInput
    outreachDrafts?: OutreachDraftCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutMembershipsInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    createdCampaigns?: DiscoveryCampaignUncheckedCreateNestedManyWithoutCreatedByInput
    emailConfiguration?: UserEmailConfigurationUncheckedCreateNestedOneWithoutUserInput
    outreachDrafts?: OutreachDraftUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutMembershipsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutMembershipsInput, UserUncheckedCreateWithoutMembershipsInput>
  }

  export type OrganizationUpsertWithoutMembersInput = {
    update: XOR<OrganizationUpdateWithoutMembersInput, OrganizationUncheckedUpdateWithoutMembersInput>
    create: XOR<OrganizationCreateWithoutMembersInput, OrganizationUncheckedCreateWithoutMembersInput>
    where?: OrganizationWhereInput
  }

  export type OrganizationUpdateToOneWithWhereWithoutMembersInput = {
    where?: OrganizationWhereInput
    data: XOR<OrganizationUpdateWithoutMembersInput, OrganizationUncheckedUpdateWithoutMembersInput>
  }

  export type OrganizationUpdateWithoutMembersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    status?: EnumOrganizationStatusFieldUpdateOperationsInput | $Enums.OrganizationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    discoveryCampaigns?: DiscoveryCampaignUpdateManyWithoutOrganizationNestedInput
    discoveredListings?: DiscoveredListingUpdateManyWithoutOrganizationNestedInput
  }

  export type OrganizationUncheckedUpdateWithoutMembersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    status?: EnumOrganizationStatusFieldUpdateOperationsInput | $Enums.OrganizationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    discoveryCampaigns?: DiscoveryCampaignUncheckedUpdateManyWithoutOrganizationNestedInput
    discoveredListings?: DiscoveredListingUncheckedUpdateManyWithoutOrganizationNestedInput
  }

  export type UserUpsertWithoutMembershipsInput = {
    update: XOR<UserUpdateWithoutMembershipsInput, UserUncheckedUpdateWithoutMembershipsInput>
    create: XOR<UserCreateWithoutMembershipsInput, UserUncheckedCreateWithoutMembershipsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutMembershipsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutMembershipsInput, UserUncheckedUpdateWithoutMembershipsInput>
  }

  export type UserUpdateWithoutMembershipsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    createdCampaigns?: DiscoveryCampaignUpdateManyWithoutCreatedByNestedInput
    emailConfiguration?: UserEmailConfigurationUpdateOneWithoutUserNestedInput
    outreachDrafts?: OutreachDraftUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutMembershipsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    createdCampaigns?: DiscoveryCampaignUncheckedUpdateManyWithoutCreatedByNestedInput
    emailConfiguration?: UserEmailConfigurationUncheckedUpdateOneWithoutUserNestedInput
    outreachDrafts?: OutreachDraftUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutRefreshTokensInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    memberships?: OrganizationMemberCreateNestedManyWithoutUserInput
    createdCampaigns?: DiscoveryCampaignCreateNestedManyWithoutCreatedByInput
    emailConfiguration?: UserEmailConfigurationCreateNestedOneWithoutUserInput
    outreachDrafts?: OutreachDraftCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutRefreshTokensInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    memberships?: OrganizationMemberUncheckedCreateNestedManyWithoutUserInput
    createdCampaigns?: DiscoveryCampaignUncheckedCreateNestedManyWithoutCreatedByInput
    emailConfiguration?: UserEmailConfigurationUncheckedCreateNestedOneWithoutUserInput
    outreachDrafts?: OutreachDraftUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutRefreshTokensInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRefreshTokensInput, UserUncheckedCreateWithoutRefreshTokensInput>
  }

  export type UserUpsertWithoutRefreshTokensInput = {
    update: XOR<UserUpdateWithoutRefreshTokensInput, UserUncheckedUpdateWithoutRefreshTokensInput>
    create: XOR<UserCreateWithoutRefreshTokensInput, UserUncheckedCreateWithoutRefreshTokensInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutRefreshTokensInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutRefreshTokensInput, UserUncheckedUpdateWithoutRefreshTokensInput>
  }

  export type UserUpdateWithoutRefreshTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memberships?: OrganizationMemberUpdateManyWithoutUserNestedInput
    createdCampaigns?: DiscoveryCampaignUpdateManyWithoutCreatedByNestedInput
    emailConfiguration?: UserEmailConfigurationUpdateOneWithoutUserNestedInput
    outreachDrafts?: OutreachDraftUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutRefreshTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memberships?: OrganizationMemberUncheckedUpdateManyWithoutUserNestedInput
    createdCampaigns?: DiscoveryCampaignUncheckedUpdateManyWithoutCreatedByNestedInput
    emailConfiguration?: UserEmailConfigurationUncheckedUpdateOneWithoutUserNestedInput
    outreachDrafts?: OutreachDraftUncheckedUpdateManyWithoutUserNestedInput
  }

  export type OrganizationCreateWithoutDiscoveryCampaignsInput = {
    id?: string
    name: string
    slug: string
    status?: $Enums.OrganizationStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    members?: OrganizationMemberCreateNestedManyWithoutOrganizationInput
    discoveredListings?: DiscoveredListingCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationUncheckedCreateWithoutDiscoveryCampaignsInput = {
    id?: string
    name: string
    slug: string
    status?: $Enums.OrganizationStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    members?: OrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput
    discoveredListings?: DiscoveredListingUncheckedCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationCreateOrConnectWithoutDiscoveryCampaignsInput = {
    where: OrganizationWhereUniqueInput
    create: XOR<OrganizationCreateWithoutDiscoveryCampaignsInput, OrganizationUncheckedCreateWithoutDiscoveryCampaignsInput>
  }

  export type UserCreateWithoutCreatedCampaignsInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    memberships?: OrganizationMemberCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    emailConfiguration?: UserEmailConfigurationCreateNestedOneWithoutUserInput
    outreachDrafts?: OutreachDraftCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutCreatedCampaignsInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    memberships?: OrganizationMemberUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    emailConfiguration?: UserEmailConfigurationUncheckedCreateNestedOneWithoutUserInput
    outreachDrafts?: OutreachDraftUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutCreatedCampaignsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutCreatedCampaignsInput, UserUncheckedCreateWithoutCreatedCampaignsInput>
  }

  export type DiscoveredListingCreateWithoutCampaignInput = {
    id?: string
    businessName: string
    websiteUrl?: string | null
    normalizedDomain?: string | null
    sourceType?: $Enums.DiscoverySourceType
    sourceName?: string | null
    directoryUrl?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    rating?: number | null
    reviewCount?: number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    organization: OrganizationCreateNestedOneWithoutDiscoveredListingsInput
    outreachDrafts?: OutreachDraftCreateNestedManyWithoutDiscoveredListingInput
  }

  export type DiscoveredListingUncheckedCreateWithoutCampaignInput = {
    id?: string
    organizationId: string
    businessName: string
    websiteUrl?: string | null
    normalizedDomain?: string | null
    sourceType?: $Enums.DiscoverySourceType
    sourceName?: string | null
    directoryUrl?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    rating?: number | null
    reviewCount?: number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    outreachDrafts?: OutreachDraftUncheckedCreateNestedManyWithoutDiscoveredListingInput
  }

  export type DiscoveredListingCreateOrConnectWithoutCampaignInput = {
    where: DiscoveredListingWhereUniqueInput
    create: XOR<DiscoveredListingCreateWithoutCampaignInput, DiscoveredListingUncheckedCreateWithoutCampaignInput>
  }

  export type DiscoveredListingCreateManyCampaignInputEnvelope = {
    data: DiscoveredListingCreateManyCampaignInput | DiscoveredListingCreateManyCampaignInput[]
    skipDuplicates?: boolean
  }

  export type OrganizationUpsertWithoutDiscoveryCampaignsInput = {
    update: XOR<OrganizationUpdateWithoutDiscoveryCampaignsInput, OrganizationUncheckedUpdateWithoutDiscoveryCampaignsInput>
    create: XOR<OrganizationCreateWithoutDiscoveryCampaignsInput, OrganizationUncheckedCreateWithoutDiscoveryCampaignsInput>
    where?: OrganizationWhereInput
  }

  export type OrganizationUpdateToOneWithWhereWithoutDiscoveryCampaignsInput = {
    where?: OrganizationWhereInput
    data: XOR<OrganizationUpdateWithoutDiscoveryCampaignsInput, OrganizationUncheckedUpdateWithoutDiscoveryCampaignsInput>
  }

  export type OrganizationUpdateWithoutDiscoveryCampaignsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    status?: EnumOrganizationStatusFieldUpdateOperationsInput | $Enums.OrganizationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    members?: OrganizationMemberUpdateManyWithoutOrganizationNestedInput
    discoveredListings?: DiscoveredListingUpdateManyWithoutOrganizationNestedInput
  }

  export type OrganizationUncheckedUpdateWithoutDiscoveryCampaignsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    status?: EnumOrganizationStatusFieldUpdateOperationsInput | $Enums.OrganizationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    members?: OrganizationMemberUncheckedUpdateManyWithoutOrganizationNestedInput
    discoveredListings?: DiscoveredListingUncheckedUpdateManyWithoutOrganizationNestedInput
  }

  export type UserUpsertWithoutCreatedCampaignsInput = {
    update: XOR<UserUpdateWithoutCreatedCampaignsInput, UserUncheckedUpdateWithoutCreatedCampaignsInput>
    create: XOR<UserCreateWithoutCreatedCampaignsInput, UserUncheckedCreateWithoutCreatedCampaignsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutCreatedCampaignsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutCreatedCampaignsInput, UserUncheckedUpdateWithoutCreatedCampaignsInput>
  }

  export type UserUpdateWithoutCreatedCampaignsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memberships?: OrganizationMemberUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    emailConfiguration?: UserEmailConfigurationUpdateOneWithoutUserNestedInput
    outreachDrafts?: OutreachDraftUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutCreatedCampaignsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memberships?: OrganizationMemberUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    emailConfiguration?: UserEmailConfigurationUncheckedUpdateOneWithoutUserNestedInput
    outreachDrafts?: OutreachDraftUncheckedUpdateManyWithoutUserNestedInput
  }

  export type DiscoveredListingUpsertWithWhereUniqueWithoutCampaignInput = {
    where: DiscoveredListingWhereUniqueInput
    update: XOR<DiscoveredListingUpdateWithoutCampaignInput, DiscoveredListingUncheckedUpdateWithoutCampaignInput>
    create: XOR<DiscoveredListingCreateWithoutCampaignInput, DiscoveredListingUncheckedCreateWithoutCampaignInput>
  }

  export type DiscoveredListingUpdateWithWhereUniqueWithoutCampaignInput = {
    where: DiscoveredListingWhereUniqueInput
    data: XOR<DiscoveredListingUpdateWithoutCampaignInput, DiscoveredListingUncheckedUpdateWithoutCampaignInput>
  }

  export type DiscoveredListingUpdateManyWithWhereWithoutCampaignInput = {
    where: DiscoveredListingScalarWhereInput
    data: XOR<DiscoveredListingUpdateManyMutationInput, DiscoveredListingUncheckedUpdateManyWithoutCampaignInput>
  }

  export type OrganizationCreateWithoutDiscoveredListingsInput = {
    id?: string
    name: string
    slug: string
    status?: $Enums.OrganizationStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    members?: OrganizationMemberCreateNestedManyWithoutOrganizationInput
    discoveryCampaigns?: DiscoveryCampaignCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationUncheckedCreateWithoutDiscoveredListingsInput = {
    id?: string
    name: string
    slug: string
    status?: $Enums.OrganizationStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    members?: OrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput
    discoveryCampaigns?: DiscoveryCampaignUncheckedCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationCreateOrConnectWithoutDiscoveredListingsInput = {
    where: OrganizationWhereUniqueInput
    create: XOR<OrganizationCreateWithoutDiscoveredListingsInput, OrganizationUncheckedCreateWithoutDiscoveredListingsInput>
  }

  export type DiscoveryCampaignCreateWithoutDiscoveredListingsInput = {
    id?: string
    name: string
    query: string
    location?: string | null
    niche?: string | null
    maxResults?: number
    resultsCount?: number
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    status?: $Enums.CampaignStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    organization: OrganizationCreateNestedOneWithoutDiscoveryCampaignsInput
    createdBy?: UserCreateNestedOneWithoutCreatedCampaignsInput
  }

  export type DiscoveryCampaignUncheckedCreateWithoutDiscoveredListingsInput = {
    id?: string
    organizationId: string
    createdById?: string | null
    name: string
    query: string
    location?: string | null
    niche?: string | null
    maxResults?: number
    resultsCount?: number
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    status?: $Enums.CampaignStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DiscoveryCampaignCreateOrConnectWithoutDiscoveredListingsInput = {
    where: DiscoveryCampaignWhereUniqueInput
    create: XOR<DiscoveryCampaignCreateWithoutDiscoveredListingsInput, DiscoveryCampaignUncheckedCreateWithoutDiscoveredListingsInput>
  }

  export type OutreachDraftCreateWithoutDiscoveredListingInput = {
    id?: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    followUps?: OutreachFollowUpCreateNestedManyWithoutOutreachDraftInput
    replies?: OutreachReplyCreateNestedManyWithoutOutreachDraftInput
    user: UserCreateNestedOneWithoutOutreachDraftsInput
  }

  export type OutreachDraftUncheckedCreateWithoutDiscoveredListingInput = {
    id?: string
    userId: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    followUps?: OutreachFollowUpUncheckedCreateNestedManyWithoutOutreachDraftInput
    replies?: OutreachReplyUncheckedCreateNestedManyWithoutOutreachDraftInput
  }

  export type OutreachDraftCreateOrConnectWithoutDiscoveredListingInput = {
    where: OutreachDraftWhereUniqueInput
    create: XOR<OutreachDraftCreateWithoutDiscoveredListingInput, OutreachDraftUncheckedCreateWithoutDiscoveredListingInput>
  }

  export type OutreachDraftCreateManyDiscoveredListingInputEnvelope = {
    data: OutreachDraftCreateManyDiscoveredListingInput | OutreachDraftCreateManyDiscoveredListingInput[]
    skipDuplicates?: boolean
  }

  export type OrganizationUpsertWithoutDiscoveredListingsInput = {
    update: XOR<OrganizationUpdateWithoutDiscoveredListingsInput, OrganizationUncheckedUpdateWithoutDiscoveredListingsInput>
    create: XOR<OrganizationCreateWithoutDiscoveredListingsInput, OrganizationUncheckedCreateWithoutDiscoveredListingsInput>
    where?: OrganizationWhereInput
  }

  export type OrganizationUpdateToOneWithWhereWithoutDiscoveredListingsInput = {
    where?: OrganizationWhereInput
    data: XOR<OrganizationUpdateWithoutDiscoveredListingsInput, OrganizationUncheckedUpdateWithoutDiscoveredListingsInput>
  }

  export type OrganizationUpdateWithoutDiscoveredListingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    status?: EnumOrganizationStatusFieldUpdateOperationsInput | $Enums.OrganizationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    members?: OrganizationMemberUpdateManyWithoutOrganizationNestedInput
    discoveryCampaigns?: DiscoveryCampaignUpdateManyWithoutOrganizationNestedInput
  }

  export type OrganizationUncheckedUpdateWithoutDiscoveredListingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    status?: EnumOrganizationStatusFieldUpdateOperationsInput | $Enums.OrganizationStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    members?: OrganizationMemberUncheckedUpdateManyWithoutOrganizationNestedInput
    discoveryCampaigns?: DiscoveryCampaignUncheckedUpdateManyWithoutOrganizationNestedInput
  }

  export type DiscoveryCampaignUpsertWithoutDiscoveredListingsInput = {
    update: XOR<DiscoveryCampaignUpdateWithoutDiscoveredListingsInput, DiscoveryCampaignUncheckedUpdateWithoutDiscoveredListingsInput>
    create: XOR<DiscoveryCampaignCreateWithoutDiscoveredListingsInput, DiscoveryCampaignUncheckedCreateWithoutDiscoveredListingsInput>
    where?: DiscoveryCampaignWhereInput
  }

  export type DiscoveryCampaignUpdateToOneWithWhereWithoutDiscoveredListingsInput = {
    where?: DiscoveryCampaignWhereInput
    data: XOR<DiscoveryCampaignUpdateWithoutDiscoveredListingsInput, DiscoveryCampaignUncheckedUpdateWithoutDiscoveredListingsInput>
  }

  export type DiscoveryCampaignUpdateWithoutDiscoveredListingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    organization?: OrganizationUpdateOneRequiredWithoutDiscoveryCampaignsNestedInput
    createdBy?: UserUpdateOneWithoutCreatedCampaignsNestedInput
  }

  export type DiscoveryCampaignUncheckedUpdateWithoutDiscoveredListingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    createdById?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachDraftUpsertWithWhereUniqueWithoutDiscoveredListingInput = {
    where: OutreachDraftWhereUniqueInput
    update: XOR<OutreachDraftUpdateWithoutDiscoveredListingInput, OutreachDraftUncheckedUpdateWithoutDiscoveredListingInput>
    create: XOR<OutreachDraftCreateWithoutDiscoveredListingInput, OutreachDraftUncheckedCreateWithoutDiscoveredListingInput>
  }

  export type OutreachDraftUpdateWithWhereUniqueWithoutDiscoveredListingInput = {
    where: OutreachDraftWhereUniqueInput
    data: XOR<OutreachDraftUpdateWithoutDiscoveredListingInput, OutreachDraftUncheckedUpdateWithoutDiscoveredListingInput>
  }

  export type OutreachDraftUpdateManyWithWhereWithoutDiscoveredListingInput = {
    where: OutreachDraftScalarWhereInput
    data: XOR<OutreachDraftUpdateManyMutationInput, OutreachDraftUncheckedUpdateManyWithoutDiscoveredListingInput>
  }

  export type UserCreateWithoutEmailConfigurationInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    memberships?: OrganizationMemberCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    createdCampaigns?: DiscoveryCampaignCreateNestedManyWithoutCreatedByInput
    outreachDrafts?: OutreachDraftCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutEmailConfigurationInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    memberships?: OrganizationMemberUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    createdCampaigns?: DiscoveryCampaignUncheckedCreateNestedManyWithoutCreatedByInput
    outreachDrafts?: OutreachDraftUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutEmailConfigurationInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutEmailConfigurationInput, UserUncheckedCreateWithoutEmailConfigurationInput>
  }

  export type UserUpsertWithoutEmailConfigurationInput = {
    update: XOR<UserUpdateWithoutEmailConfigurationInput, UserUncheckedUpdateWithoutEmailConfigurationInput>
    create: XOR<UserCreateWithoutEmailConfigurationInput, UserUncheckedCreateWithoutEmailConfigurationInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutEmailConfigurationInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutEmailConfigurationInput, UserUncheckedUpdateWithoutEmailConfigurationInput>
  }

  export type UserUpdateWithoutEmailConfigurationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memberships?: OrganizationMemberUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    createdCampaigns?: DiscoveryCampaignUpdateManyWithoutCreatedByNestedInput
    outreachDrafts?: OutreachDraftUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutEmailConfigurationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memberships?: OrganizationMemberUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    createdCampaigns?: DiscoveryCampaignUncheckedUpdateManyWithoutCreatedByNestedInput
    outreachDrafts?: OutreachDraftUncheckedUpdateManyWithoutUserNestedInput
  }

  export type OutreachFollowUpCreateWithoutOutreachDraftInput = {
    id?: string
    stepNumber: number
    subject: string
    body: string
    status?: $Enums.OutreachDraftStatus
    scheduledAt?: Date | string | null
    sentAt?: Date | string | null
    messageId?: string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OutreachFollowUpUncheckedCreateWithoutOutreachDraftInput = {
    id?: string
    stepNumber: number
    subject: string
    body: string
    status?: $Enums.OutreachDraftStatus
    scheduledAt?: Date | string | null
    sentAt?: Date | string | null
    messageId?: string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OutreachFollowUpCreateOrConnectWithoutOutreachDraftInput = {
    where: OutreachFollowUpWhereUniqueInput
    create: XOR<OutreachFollowUpCreateWithoutOutreachDraftInput, OutreachFollowUpUncheckedCreateWithoutOutreachDraftInput>
  }

  export type OutreachFollowUpCreateManyOutreachDraftInputEnvelope = {
    data: OutreachFollowUpCreateManyOutreachDraftInput | OutreachFollowUpCreateManyOutreachDraftInput[]
    skipDuplicates?: boolean
  }

  export type OutreachReplyCreateWithoutOutreachDraftInput = {
    id?: string
    fromEmail: string
    subject?: string | null
    bodyText: string
    messageId: string
    inReplyTo?: string | null
    receivedAt: Date | string
    createdAt?: Date | string
  }

  export type OutreachReplyUncheckedCreateWithoutOutreachDraftInput = {
    id?: string
    fromEmail: string
    subject?: string | null
    bodyText: string
    messageId: string
    inReplyTo?: string | null
    receivedAt: Date | string
    createdAt?: Date | string
  }

  export type OutreachReplyCreateOrConnectWithoutOutreachDraftInput = {
    where: OutreachReplyWhereUniqueInput
    create: XOR<OutreachReplyCreateWithoutOutreachDraftInput, OutreachReplyUncheckedCreateWithoutOutreachDraftInput>
  }

  export type OutreachReplyCreateManyOutreachDraftInputEnvelope = {
    data: OutreachReplyCreateManyOutreachDraftInput | OutreachReplyCreateManyOutreachDraftInput[]
    skipDuplicates?: boolean
  }

  export type UserCreateWithoutOutreachDraftsInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    memberships?: OrganizationMemberCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    createdCampaigns?: DiscoveryCampaignCreateNestedManyWithoutCreatedByInput
    emailConfiguration?: UserEmailConfigurationCreateNestedOneWithoutUserInput
  }

  export type UserUncheckedCreateWithoutOutreachDraftsInput = {
    id?: string
    email: string
    passwordHash: string
    name?: string | null
    avatarUrl?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    isEmailVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    memberships?: OrganizationMemberUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    createdCampaigns?: DiscoveryCampaignUncheckedCreateNestedManyWithoutCreatedByInput
    emailConfiguration?: UserEmailConfigurationUncheckedCreateNestedOneWithoutUserInput
  }

  export type UserCreateOrConnectWithoutOutreachDraftsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutOutreachDraftsInput, UserUncheckedCreateWithoutOutreachDraftsInput>
  }

  export type DiscoveredListingCreateWithoutOutreachDraftsInput = {
    id?: string
    businessName: string
    websiteUrl?: string | null
    normalizedDomain?: string | null
    sourceType?: $Enums.DiscoverySourceType
    sourceName?: string | null
    directoryUrl?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    rating?: number | null
    reviewCount?: number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    organization: OrganizationCreateNestedOneWithoutDiscoveredListingsInput
    campaign: DiscoveryCampaignCreateNestedOneWithoutDiscoveredListingsInput
  }

  export type DiscoveredListingUncheckedCreateWithoutOutreachDraftsInput = {
    id?: string
    organizationId: string
    campaignId: string
    businessName: string
    websiteUrl?: string | null
    normalizedDomain?: string | null
    sourceType?: $Enums.DiscoverySourceType
    sourceName?: string | null
    directoryUrl?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    rating?: number | null
    reviewCount?: number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DiscoveredListingCreateOrConnectWithoutOutreachDraftsInput = {
    where: DiscoveredListingWhereUniqueInput
    create: XOR<DiscoveredListingCreateWithoutOutreachDraftsInput, DiscoveredListingUncheckedCreateWithoutOutreachDraftsInput>
  }

  export type OutreachFollowUpUpsertWithWhereUniqueWithoutOutreachDraftInput = {
    where: OutreachFollowUpWhereUniqueInput
    update: XOR<OutreachFollowUpUpdateWithoutOutreachDraftInput, OutreachFollowUpUncheckedUpdateWithoutOutreachDraftInput>
    create: XOR<OutreachFollowUpCreateWithoutOutreachDraftInput, OutreachFollowUpUncheckedCreateWithoutOutreachDraftInput>
  }

  export type OutreachFollowUpUpdateWithWhereUniqueWithoutOutreachDraftInput = {
    where: OutreachFollowUpWhereUniqueInput
    data: XOR<OutreachFollowUpUpdateWithoutOutreachDraftInput, OutreachFollowUpUncheckedUpdateWithoutOutreachDraftInput>
  }

  export type OutreachFollowUpUpdateManyWithWhereWithoutOutreachDraftInput = {
    where: OutreachFollowUpScalarWhereInput
    data: XOR<OutreachFollowUpUpdateManyMutationInput, OutreachFollowUpUncheckedUpdateManyWithoutOutreachDraftInput>
  }

  export type OutreachFollowUpScalarWhereInput = {
    AND?: OutreachFollowUpScalarWhereInput | OutreachFollowUpScalarWhereInput[]
    OR?: OutreachFollowUpScalarWhereInput[]
    NOT?: OutreachFollowUpScalarWhereInput | OutreachFollowUpScalarWhereInput[]
    id?: StringFilter<"OutreachFollowUp"> | string
    outreachDraftId?: StringFilter<"OutreachFollowUp"> | string
    stepNumber?: IntFilter<"OutreachFollowUp"> | number
    subject?: StringFilter<"OutreachFollowUp"> | string
    body?: StringFilter<"OutreachFollowUp"> | string
    status?: EnumOutreachDraftStatusFilter<"OutreachFollowUp"> | $Enums.OutreachDraftStatus
    scheduledAt?: DateTimeNullableFilter<"OutreachFollowUp"> | Date | string | null
    sentAt?: DateTimeNullableFilter<"OutreachFollowUp"> | Date | string | null
    messageId?: StringNullableFilter<"OutreachFollowUp"> | string | null
    errorMessage?: StringNullableFilter<"OutreachFollowUp"> | string | null
    createdAt?: DateTimeFilter<"OutreachFollowUp"> | Date | string
    updatedAt?: DateTimeFilter<"OutreachFollowUp"> | Date | string
  }

  export type OutreachReplyUpsertWithWhereUniqueWithoutOutreachDraftInput = {
    where: OutreachReplyWhereUniqueInput
    update: XOR<OutreachReplyUpdateWithoutOutreachDraftInput, OutreachReplyUncheckedUpdateWithoutOutreachDraftInput>
    create: XOR<OutreachReplyCreateWithoutOutreachDraftInput, OutreachReplyUncheckedCreateWithoutOutreachDraftInput>
  }

  export type OutreachReplyUpdateWithWhereUniqueWithoutOutreachDraftInput = {
    where: OutreachReplyWhereUniqueInput
    data: XOR<OutreachReplyUpdateWithoutOutreachDraftInput, OutreachReplyUncheckedUpdateWithoutOutreachDraftInput>
  }

  export type OutreachReplyUpdateManyWithWhereWithoutOutreachDraftInput = {
    where: OutreachReplyScalarWhereInput
    data: XOR<OutreachReplyUpdateManyMutationInput, OutreachReplyUncheckedUpdateManyWithoutOutreachDraftInput>
  }

  export type OutreachReplyScalarWhereInput = {
    AND?: OutreachReplyScalarWhereInput | OutreachReplyScalarWhereInput[]
    OR?: OutreachReplyScalarWhereInput[]
    NOT?: OutreachReplyScalarWhereInput | OutreachReplyScalarWhereInput[]
    id?: StringFilter<"OutreachReply"> | string
    outreachDraftId?: StringFilter<"OutreachReply"> | string
    fromEmail?: StringFilter<"OutreachReply"> | string
    subject?: StringNullableFilter<"OutreachReply"> | string | null
    bodyText?: StringFilter<"OutreachReply"> | string
    messageId?: StringFilter<"OutreachReply"> | string
    inReplyTo?: StringNullableFilter<"OutreachReply"> | string | null
    receivedAt?: DateTimeFilter<"OutreachReply"> | Date | string
    createdAt?: DateTimeFilter<"OutreachReply"> | Date | string
  }

  export type UserUpsertWithoutOutreachDraftsInput = {
    update: XOR<UserUpdateWithoutOutreachDraftsInput, UserUncheckedUpdateWithoutOutreachDraftsInput>
    create: XOR<UserCreateWithoutOutreachDraftsInput, UserUncheckedCreateWithoutOutreachDraftsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutOutreachDraftsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutOutreachDraftsInput, UserUncheckedUpdateWithoutOutreachDraftsInput>
  }

  export type UserUpdateWithoutOutreachDraftsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memberships?: OrganizationMemberUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    createdCampaigns?: DiscoveryCampaignUpdateManyWithoutCreatedByNestedInput
    emailConfiguration?: UserEmailConfigurationUpdateOneWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutOutreachDraftsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    memberships?: OrganizationMemberUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    createdCampaigns?: DiscoveryCampaignUncheckedUpdateManyWithoutCreatedByNestedInput
    emailConfiguration?: UserEmailConfigurationUncheckedUpdateOneWithoutUserNestedInput
  }

  export type DiscoveredListingUpsertWithoutOutreachDraftsInput = {
    update: XOR<DiscoveredListingUpdateWithoutOutreachDraftsInput, DiscoveredListingUncheckedUpdateWithoutOutreachDraftsInput>
    create: XOR<DiscoveredListingCreateWithoutOutreachDraftsInput, DiscoveredListingUncheckedCreateWithoutOutreachDraftsInput>
    where?: DiscoveredListingWhereInput
  }

  export type DiscoveredListingUpdateToOneWithWhereWithoutOutreachDraftsInput = {
    where?: DiscoveredListingWhereInput
    data: XOR<DiscoveredListingUpdateWithoutOutreachDraftsInput, DiscoveredListingUncheckedUpdateWithoutOutreachDraftsInput>
  }

  export type DiscoveredListingUpdateWithoutOutreachDraftsInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    organization?: OrganizationUpdateOneRequiredWithoutDiscoveredListingsNestedInput
    campaign?: DiscoveryCampaignUpdateOneRequiredWithoutDiscoveredListingsNestedInput
  }

  export type DiscoveredListingUncheckedUpdateWithoutOutreachDraftsInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachDraftCreateWithoutFollowUpsInput = {
    id?: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    replies?: OutreachReplyCreateNestedManyWithoutOutreachDraftInput
    user: UserCreateNestedOneWithoutOutreachDraftsInput
    discoveredListing: DiscoveredListingCreateNestedOneWithoutOutreachDraftsInput
  }

  export type OutreachDraftUncheckedCreateWithoutFollowUpsInput = {
    id?: string
    userId: string
    discoveredListingId: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    replies?: OutreachReplyUncheckedCreateNestedManyWithoutOutreachDraftInput
  }

  export type OutreachDraftCreateOrConnectWithoutFollowUpsInput = {
    where: OutreachDraftWhereUniqueInput
    create: XOR<OutreachDraftCreateWithoutFollowUpsInput, OutreachDraftUncheckedCreateWithoutFollowUpsInput>
  }

  export type OutreachDraftUpsertWithoutFollowUpsInput = {
    update: XOR<OutreachDraftUpdateWithoutFollowUpsInput, OutreachDraftUncheckedUpdateWithoutFollowUpsInput>
    create: XOR<OutreachDraftCreateWithoutFollowUpsInput, OutreachDraftUncheckedCreateWithoutFollowUpsInput>
    where?: OutreachDraftWhereInput
  }

  export type OutreachDraftUpdateToOneWithWhereWithoutFollowUpsInput = {
    where?: OutreachDraftWhereInput
    data: XOR<OutreachDraftUpdateWithoutFollowUpsInput, OutreachDraftUncheckedUpdateWithoutFollowUpsInput>
  }

  export type OutreachDraftUpdateWithoutFollowUpsInput = {
    id?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    replies?: OutreachReplyUpdateManyWithoutOutreachDraftNestedInput
    user?: UserUpdateOneRequiredWithoutOutreachDraftsNestedInput
    discoveredListing?: DiscoveredListingUpdateOneRequiredWithoutOutreachDraftsNestedInput
  }

  export type OutreachDraftUncheckedUpdateWithoutFollowUpsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    discoveredListingId?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    replies?: OutreachReplyUncheckedUpdateManyWithoutOutreachDraftNestedInput
  }

  export type OutreachDraftCreateWithoutRepliesInput = {
    id?: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    followUps?: OutreachFollowUpCreateNestedManyWithoutOutreachDraftInput
    user: UserCreateNestedOneWithoutOutreachDraftsInput
    discoveredListing: DiscoveredListingCreateNestedOneWithoutOutreachDraftsInput
  }

  export type OutreachDraftUncheckedCreateWithoutRepliesInput = {
    id?: string
    userId: string
    discoveredListingId: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    followUps?: OutreachFollowUpUncheckedCreateNestedManyWithoutOutreachDraftInput
  }

  export type OutreachDraftCreateOrConnectWithoutRepliesInput = {
    where: OutreachDraftWhereUniqueInput
    create: XOR<OutreachDraftCreateWithoutRepliesInput, OutreachDraftUncheckedCreateWithoutRepliesInput>
  }

  export type OutreachDraftUpsertWithoutRepliesInput = {
    update: XOR<OutreachDraftUpdateWithoutRepliesInput, OutreachDraftUncheckedUpdateWithoutRepliesInput>
    create: XOR<OutreachDraftCreateWithoutRepliesInput, OutreachDraftUncheckedCreateWithoutRepliesInput>
    where?: OutreachDraftWhereInput
  }

  export type OutreachDraftUpdateToOneWithWhereWithoutRepliesInput = {
    where?: OutreachDraftWhereInput
    data: XOR<OutreachDraftUpdateWithoutRepliesInput, OutreachDraftUncheckedUpdateWithoutRepliesInput>
  }

  export type OutreachDraftUpdateWithoutRepliesInput = {
    id?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    followUps?: OutreachFollowUpUpdateManyWithoutOutreachDraftNestedInput
    user?: UserUpdateOneRequiredWithoutOutreachDraftsNestedInput
    discoveredListing?: DiscoveredListingUpdateOneRequiredWithoutOutreachDraftsNestedInput
  }

  export type OutreachDraftUncheckedUpdateWithoutRepliesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    discoveredListingId?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    followUps?: OutreachFollowUpUncheckedUpdateManyWithoutOutreachDraftNestedInput
  }

  export type OrganizationMemberCreateManyUserInput = {
    id?: string
    organizationId: string
    role?: $Enums.OrganizationRole
    status?: $Enums.OrganizationMembershipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RefreshTokenCreateManyUserInput = {
    id?: string
    tokenHash: string
    familyId: string
    expiresAt: Date | string
    createdAt?: Date | string
    revokedAt?: Date | string | null
  }

  export type DiscoveryCampaignCreateManyCreatedByInput = {
    id?: string
    organizationId: string
    name: string
    query: string
    location?: string | null
    niche?: string | null
    maxResults?: number
    resultsCount?: number
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    status?: $Enums.CampaignStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OutreachDraftCreateManyUserInput = {
    id?: string
    discoveredListingId: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrganizationMemberUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumOrganizationRoleFieldUpdateOperationsInput | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFieldUpdateOperationsInput | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    organization?: OrganizationUpdateOneRequiredWithoutMembersNestedInput
  }

  export type OrganizationMemberUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    role?: EnumOrganizationRoleFieldUpdateOperationsInput | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFieldUpdateOperationsInput | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizationMemberUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    role?: EnumOrganizationRoleFieldUpdateOperationsInput | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFieldUpdateOperationsInput | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RefreshTokenUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RefreshTokenUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DiscoveryCampaignUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    organization?: OrganizationUpdateOneRequiredWithoutDiscoveryCampaignsNestedInput
    discoveredListings?: DiscoveredListingUpdateManyWithoutCampaignNestedInput
  }

  export type DiscoveryCampaignUncheckedUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    discoveredListings?: DiscoveredListingUncheckedUpdateManyWithoutCampaignNestedInput
  }

  export type DiscoveryCampaignUncheckedUpdateManyWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachDraftUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    followUps?: OutreachFollowUpUpdateManyWithoutOutreachDraftNestedInput
    replies?: OutreachReplyUpdateManyWithoutOutreachDraftNestedInput
    discoveredListing?: DiscoveredListingUpdateOneRequiredWithoutOutreachDraftsNestedInput
  }

  export type OutreachDraftUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    discoveredListingId?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    followUps?: OutreachFollowUpUncheckedUpdateManyWithoutOutreachDraftNestedInput
    replies?: OutreachReplyUncheckedUpdateManyWithoutOutreachDraftNestedInput
  }

  export type OutreachDraftUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    discoveredListingId?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizationMemberCreateManyOrganizationInput = {
    id?: string
    userId: string
    role?: $Enums.OrganizationRole
    status?: $Enums.OrganizationMembershipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DiscoveryCampaignCreateManyOrganizationInput = {
    id?: string
    createdById?: string | null
    name: string
    query: string
    location?: string | null
    niche?: string | null
    maxResults?: number
    resultsCount?: number
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    status?: $Enums.CampaignStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DiscoveredListingCreateManyOrganizationInput = {
    id?: string
    campaignId: string
    businessName: string
    websiteUrl?: string | null
    normalizedDomain?: string | null
    sourceType?: $Enums.DiscoverySourceType
    sourceName?: string | null
    directoryUrl?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    rating?: number | null
    reviewCount?: number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrganizationMemberUpdateWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumOrganizationRoleFieldUpdateOperationsInput | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFieldUpdateOperationsInput | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutMembershipsNestedInput
  }

  export type OrganizationMemberUncheckedUpdateWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: EnumOrganizationRoleFieldUpdateOperationsInput | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFieldUpdateOperationsInput | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizationMemberUncheckedUpdateManyWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: EnumOrganizationRoleFieldUpdateOperationsInput | $Enums.OrganizationRole
    status?: EnumOrganizationMembershipStatusFieldUpdateOperationsInput | $Enums.OrganizationMembershipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DiscoveryCampaignUpdateWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: UserUpdateOneWithoutCreatedCampaignsNestedInput
    discoveredListings?: DiscoveredListingUpdateManyWithoutCampaignNestedInput
  }

  export type DiscoveryCampaignUncheckedUpdateWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdById?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    discoveredListings?: DiscoveredListingUncheckedUpdateManyWithoutCampaignNestedInput
  }

  export type DiscoveryCampaignUncheckedUpdateManyWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdById?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    niche?: NullableStringFieldUpdateOperationsInput | string | null
    maxResults?: IntFieldUpdateOperationsInput | number
    resultsCount?: IntFieldUpdateOperationsInput | number
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DiscoveredListingUpdateWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaign?: DiscoveryCampaignUpdateOneRequiredWithoutDiscoveredListingsNestedInput
    outreachDrafts?: OutreachDraftUpdateManyWithoutDiscoveredListingNestedInput
  }

  export type DiscoveredListingUncheckedUpdateWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    outreachDrafts?: OutreachDraftUncheckedUpdateManyWithoutDiscoveredListingNestedInput
  }

  export type DiscoveredListingUncheckedUpdateManyWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DiscoveredListingCreateManyCampaignInput = {
    id?: string
    organizationId: string
    businessName: string
    websiteUrl?: string | null
    normalizedDomain?: string | null
    sourceType?: $Enums.DiscoverySourceType
    sourceName?: string | null
    directoryUrl?: string | null
    email?: string | null
    phone?: string | null
    address?: string | null
    rating?: number | null
    reviewCount?: number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DiscoveredListingUpdateWithoutCampaignInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    organization?: OrganizationUpdateOneRequiredWithoutDiscoveredListingsNestedInput
    outreachDrafts?: OutreachDraftUpdateManyWithoutDiscoveredListingNestedInput
  }

  export type DiscoveredListingUncheckedUpdateWithoutCampaignInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    outreachDrafts?: OutreachDraftUncheckedUpdateManyWithoutDiscoveredListingNestedInput
  }

  export type DiscoveredListingUncheckedUpdateManyWithoutCampaignInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizationId?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    websiteUrl?: NullableStringFieldUpdateOperationsInput | string | null
    normalizedDomain?: NullableStringFieldUpdateOperationsInput | string | null
    sourceType?: EnumDiscoverySourceTypeFieldUpdateOperationsInput | $Enums.DiscoverySourceType
    sourceName?: NullableStringFieldUpdateOperationsInput | string | null
    directoryUrl?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    rating?: NullableFloatFieldUpdateOperationsInput | number | null
    reviewCount?: NullableIntFieldUpdateOperationsInput | number | null
    rawPayload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachDraftCreateManyDiscoveredListingInput = {
    id?: string
    userId: string
    recipientEmail: string
    recipientName?: string | null
    subject: string
    body: string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: $Enums.OutreachDraftStatus
    sentAt?: Date | string | null
    messageId?: string | null
    repliedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OutreachDraftUpdateWithoutDiscoveredListingInput = {
    id?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    followUps?: OutreachFollowUpUpdateManyWithoutOutreachDraftNestedInput
    replies?: OutreachReplyUpdateManyWithoutOutreachDraftNestedInput
    user?: UserUpdateOneRequiredWithoutOutreachDraftsNestedInput
  }

  export type OutreachDraftUncheckedUpdateWithoutDiscoveredListingInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    followUps?: OutreachFollowUpUncheckedUpdateManyWithoutOutreachDraftNestedInput
    replies?: OutreachReplyUncheckedUpdateManyWithoutOutreachDraftNestedInput
  }

  export type OutreachDraftUncheckedUpdateManyWithoutDiscoveredListingInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    recipientEmail?: StringFieldUpdateOperationsInput | string
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    auditSummary?: NullableJsonNullValueInput | InputJsonValue
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    repliedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachFollowUpCreateManyOutreachDraftInput = {
    id?: string
    stepNumber: number
    subject: string
    body: string
    status?: $Enums.OutreachDraftStatus
    scheduledAt?: Date | string | null
    sentAt?: Date | string | null
    messageId?: string | null
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OutreachReplyCreateManyOutreachDraftInput = {
    id?: string
    fromEmail: string
    subject?: string | null
    bodyText: string
    messageId: string
    inReplyTo?: string | null
    receivedAt: Date | string
    createdAt?: Date | string
  }

  export type OutreachFollowUpUpdateWithoutOutreachDraftInput = {
    id?: StringFieldUpdateOperationsInput | string
    stepNumber?: IntFieldUpdateOperationsInput | number
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachFollowUpUncheckedUpdateWithoutOutreachDraftInput = {
    id?: StringFieldUpdateOperationsInput | string
    stepNumber?: IntFieldUpdateOperationsInput | number
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachFollowUpUncheckedUpdateManyWithoutOutreachDraftInput = {
    id?: StringFieldUpdateOperationsInput | string
    stepNumber?: IntFieldUpdateOperationsInput | number
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    status?: EnumOutreachDraftStatusFieldUpdateOperationsInput | $Enums.OutreachDraftStatus
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    messageId?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachReplyUpdateWithoutOutreachDraftInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromEmail?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    bodyText?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    inReplyTo?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachReplyUncheckedUpdateWithoutOutreachDraftInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromEmail?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    bodyText?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    inReplyTo?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OutreachReplyUncheckedUpdateManyWithoutOutreachDraftInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromEmail?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    bodyText?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    inReplyTo?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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