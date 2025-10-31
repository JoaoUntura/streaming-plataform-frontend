/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\nmutation createVideoReview($videoReview: VideoReviewInput!) {\n  createVideoReview(input: $videoReview) {\n      externalId\n      viewer\n      comment\n      rating\n      userApp{\n        name\n        externalId\n        picture\n      }\n  }\n}\n": typeof types.CreateVideoReviewDocument,
    "\n  query GetCourses {\n    courses {\n      externalId\n      title\n      thumbNailId\n      videoList {\n        externalId\n        manifestId\n        thumbNailId\n        title\n      }\n    }\n  }\n": typeof types.GetCoursesDocument,
    "\n  query userApp {\n    userApp {\n      name\n      email\n      picture\n    }\n  }\n": typeof types.UserAppDocument,
};
const documents: Documents = {
    "\nmutation createVideoReview($videoReview: VideoReviewInput!) {\n  createVideoReview(input: $videoReview) {\n      externalId\n      viewer\n      comment\n      rating\n      userApp{\n        name\n        externalId\n        picture\n      }\n  }\n}\n": types.CreateVideoReviewDocument,
    "\n  query GetCourses {\n    courses {\n      externalId\n      title\n      thumbNailId\n      videoList {\n        externalId\n        manifestId\n        thumbNailId\n        title\n      }\n    }\n  }\n": types.GetCoursesDocument,
    "\n  query userApp {\n    userApp {\n      name\n      email\n      picture\n    }\n  }\n": types.UserAppDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\nmutation createVideoReview($videoReview: VideoReviewInput!) {\n  createVideoReview(input: $videoReview) {\n      externalId\n      viewer\n      comment\n      rating\n      userApp{\n        name\n        externalId\n        picture\n      }\n  }\n}\n"): (typeof documents)["\nmutation createVideoReview($videoReview: VideoReviewInput!) {\n  createVideoReview(input: $videoReview) {\n      externalId\n      viewer\n      comment\n      rating\n      userApp{\n        name\n        externalId\n        picture\n      }\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCourses {\n    courses {\n      externalId\n      title\n      thumbNailId\n      videoList {\n        externalId\n        manifestId\n        thumbNailId\n        title\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCourses {\n    courses {\n      externalId\n      title\n      thumbNailId\n      videoList {\n        externalId\n        manifestId\n        thumbNailId\n        title\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query userApp {\n    userApp {\n      name\n      email\n      picture\n    }\n  }\n"): (typeof documents)["\n  query userApp {\n    userApp {\n      name\n      email\n      picture\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;