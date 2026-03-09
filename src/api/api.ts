// import instance from "./request";
 
 
// // post请求，有参数,如传用户名和密码
// export const loginAPI = (data: ReqLogin) =>
//     instance.post("/admin/login", data);
 
// //  get请求，没参数，
// export const FlashSessionListApi = (): Res<null> =>
//     instance.get("/flashSession/list");
 
// // get请求，有参数，路径也要传参  (也可能直接在这写类型，不过不建议,大点的项目会维护一麻烦)
// export const ProductCategoryApi = (params: { parentId: number }): any =>
//     instance.get(`/productCategory/list/${params.parentId}`, { params });