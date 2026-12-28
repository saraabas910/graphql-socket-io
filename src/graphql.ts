import { GraphQLNonNull, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql";
import { createHandler } from 'graphql-http/lib/use/express';
import { GraphQLUserType } from "./modules/user/graphql/user.type.js";
import { userResolver } from "./modules/user/graphql/user.resolver.js";
import { addPostResolver } from "./modules/post/graphql/resolver.js";
import { GraphQLBoolean } from "graphql";
import { GQLPostResponse} from "./modules/post/graphql/post.js";

const query =new GraphQLObjectType({
  name: 'RootQuery',
  fields: {
    users: {
      type : GraphQLUserType,
      args: {
        id: { type: GraphQLString }
      },
        resolve:userResolver
   
    }
  }})

  const mutation = new GraphQLObjectType({
    name: 'RootMutation',
    fields:{
      addPost:{
        type: GQLPostResponse,
          args: {
        content: {
          type:new GraphQLNonNull(GraphQLString) 
        },
        allowedcomments: {
          type: GraphQLBoolean
        }
      },
        resolve:addPostResolver 
      },

      updatePost:{
        type: GraphQLString,
        args:{
          
        },
        resolve: ()=>{}
      }
    }
  })
const schema = new GraphQLSchema({
 query:query,
 mutation: mutation
});
//دي الدالة اللي بتوصل GraphQL بطلبات Express، وبتستقبل الـ Request.
export const handler = createHandler({
    schema,
    context: (req) => {
      //دي وظيفة بنجهز فيها معلومات هنحتاجها أثناء تنفيذ GraphQL.
        return {
            headers: req.headers
        }
    }
});





























