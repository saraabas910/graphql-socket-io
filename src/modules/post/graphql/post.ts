import { GraphQLBoolean, GraphQLID, GraphQLObjectType, GraphQLString } from "graphql/type";
import { GraphQLUserType } from "../../user/graphql/user.type.js";

export const GQLPostType = new GraphQLObjectType({
    name: "PostQuery",
    fields: {
        id: { type: GraphQLID },
        content: { type: GraphQLString },
        allowedcomments: { type: GraphQLBoolean },
        user: { type: GraphQLUserType } 
    }
});

export const GQLPostResponse = new GraphQLObjectType({
    name: "PostResponse",
    fields: {
        message: { type: GraphQLString },
        success: { type: GraphQLBoolean },
        data: { type: GQLPostType }
    }
});