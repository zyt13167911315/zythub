const query = require('./fun')
const sqlCount = 'SQL_CALC_FOUND_ROWS';
const { ADMIN, USER, SWIPER, SPEED, ORDERS } = require('./database')
let { sqlUpdateStr, sqlAddStr, sqlSelectStr, sqlWhereStr } = require('../util.js');
/**
 * 所有请求方法
 */
/**
 *  登录
 */
function isAdminLogin(data) {
    return new Promise((resolve, reject) => {
        query(`select  * from ${ADMIN} where name=? and password=?`, data)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 获取用户的数目
 */
function getUserCount() {
    return new Promise((resolve, reject) => {
        query(`select count(userId) as counts from ${USER}`)
            .then((res) => {
                resolve(res[0]['counts'])
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 获取分页用户数
 */
function getUserList(num, limit, like) {
    return new Promise((resolve, reject) => {
        let condition = '';
        Object.entries(like).forEach((item) => {
            if (item[1] != undefined && item[1] != "") {
                if (!String(condition).length) {
                    condition += " where "
                } else {
                    condition += " and "
                }
                condition += `${item[0]} like '%${item[1]}%'`
            }
        })
        query(`select  ${sqlCount} * from ${USER} ${condition}  limit ?,${limit}`, { num }, true)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 获取管理员总数目
 */
function getAdminCount() {
    return new Promise((resolve, reject) => {
        query(`select count(id) as counts from ${ADMIN}`)
            .then((res) => {
                resolve(res[0]['counts'])
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 获取管理员全部信息
 */
function GetAdminList(num, limit, like) {
    return new Promise((resolve, reject) => {
        let condition = '';
        condition = sqlSelectStr(condition, like);
        query(`select ${sqlCount} * from ${ADMIN} ${condition}  limit ?,${limit}`, { num }, true)
            .then(async (res) => {
                resolve(res);
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 根据管理员id查询管理员信息
 */
function GetAdminById(id) {
    return new Promise((resolve, reject) => {
        query(`select * from ${ADMIN} where id=?`, { id })
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 根据id修改管理员信息
 */
function UpdateAdminById(id, data) {
    return new Promise((resolve, reject) => {
        let sql = '';
        sql = sqlUpdateStr(sql, data);
        query(`UPDATE ${ADMIN} SET ${sql} WHERE id=${id}`)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 根据id删除管理员
 */
function DeleteAdminById(id) {
    return new Promise((resolve, reject) => {
        query(`DELETE FROM ${ADMIN} WHERE id=?`, id)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 添加管理员
 */
function addAdmin(data) {
    return new Promise((resolve, reject) => {
        let obj = sqlAddStr(data);
        query(`INSERT INTO ${ADMIN}(${obj.keys}) VALUES(${obj.vals}) `)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 根据id获取用户信息
 */
function GetUsersById(id) {
    return new Promise((resolve, reject) => {
        query(`select * from ${USER} where userId=?`, { id })
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 删除用户的方法
 */
function DeleteUserById(id) {
    return new Promise((resolve, reject) => {
        query(`DELETE FROM ${USER} WHERE userId=?`, { id })
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 添加轮播图
 */
function uploadSwiperImg(data) {
    return new Promise((resolve, reject) => {
        let obj = sqlAddStr(data);
        query(`INSERT INTO ${SWIPER}(${obj.keys}) VALUES(${obj.vals})`)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 修改轮播图
 */
function updataSwiperImg(swiperId, data) {
    return new Promise((resolve, reject) => {
        let sql = '';
        sql = sqlUpdateStr(sql, data);
        query(`UPDATE ${SWIPER} SET ${sql} WHERE swiperId=${swiperId}`)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 获取所有轮播图
 */
function getSwiperList() {
    return new Promise((resolve, reject) => {
        query(`select *  from ${SWIPER} ORDER BY swiperIndex ASC`)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 删除指定id的轮播图
 */
function deleteSwiperById(swiperId) {
    return new Promise((resolve, reject) => {
        query(`DELETE FROM ${SWIPER} WHERE swiperId=?`, { swiperId })
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 更换轮播顺序
 */
function updataSwiperWz(data) {
    let sql = data.map(item => {
        return `UPDATE ${SWIPER} SET swiperIndex=${item.swiperIndex} WHERE swiperId=${item.swiperId}`
    })
    return new Promise((resolve, reject) => {
        query(sql)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 *根据swiperId查询轮播图的顺序
 */
function getSwiperIdByIndex(swiperId) {
    return new Promise((resolve, reject) => {
        query(`select *  from ${SWIPER} where swiperId=${swiperId}`)
            .then((res) => {
                resolve(res[0].swiperIndex)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 获取高铁的总数
 */
function getSpeedCount() {
    return new Promise((resolve, reject) => {
        query(`select count(speedId) as counts from ${SPEED}`)
            .then((res) => {
                resolve(res[0]['counts'])
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 获取高铁列表
 */
function getSpeedList(num, limit, like) {
    return new Promise((resolve, reject) => {
        let condition = '';
        condition = sqlSelectStr(condition, like);
        query(`select  ${sqlCount} * from ${SPEED} ${condition}  limit ?,${limit}`, { num }, true)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 根据id获取高铁信息
 */
function getSpeedById(id) {
    return new Promise((resolve, reject) => {
        query(`select * from ${SPEED} where speedId=?`, { id })
            .then((res) => {
                resolve(res[0])
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 添加高铁
 */
function addSpeed(data) {
    return new Promise((resolve, reject) => {
        let obj = sqlAddStr(data);
        query(`INSERT INTO ${SPEED}(${obj.keys}) VALUES(${obj.vals}) `)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 删除高铁
 */
function deleteSpeedById(speedId) {
    return new Promise((resolve, reject) => {
        query(`DELETE FROM ${SPEED} WHERE speedId=?`, { speedId })
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 修改高铁
 */
function updataSpeed(speedId, data) {
    return new Promise((resolve, reject) => {
        let sql = '';
        sql = sqlUpdateStr(sql, data);
        query(`UPDATE ${SPEED} SET ${sql} WHERE speedId=${speedId}`)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 获取订单数目
 */
function getOrderCount() {
    return new Promise((resolve, reject) => {
        query(`select count(orderId) as counts from ${ORDERS}`)
            .then((res) => {
                resolve(res[0]['counts'])
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 获取一周用户数据
 */
function getUserListWord() {
    return new Promise((resolve, reject) => {
        query(`select  ${sqlCount} * from ${USER} where YEARWEEK(date_format(userTime,'%Y-%m-%d'),1) = YEARWEEK(now(),1)`, {}, true)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    });
}
/**
 * 获取订单列表
 */
function getOrderList(num, limit, like) {
    return new Promise((resolve, reject) => {
        let condition = '';
        condition = sqlWhereStr(condition, {
            [`${ORDERS}.userId`]: `${USER}.userId`,
            [`${ORDERS}.speedId`]: `${SPEED}.speedId`,
            [`${ORDERS}.orderId`]: like.orderId
        });
        query(`select  ${sqlCount} ${ORDERS}.*,${SPEED}.*,${USER}.userName,${USER}.userUrl,${USER}.userSex,${USER}.userId,${USER}.beginMoney from ${SPEED},${USER},${ORDERS} ${condition}  limit ?,${limit}`, { num }, true)
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 删除订单
 */
function DeleteorderById(orderId) {
    return new Promise((resolve, reject) => {
        query(`DELETE FROM ${ORDERS} WHERE orderId=?`, { orderId })
            .then((res) => {
                resolve(res)
            })
            .catch((err) => {
                reject(err)
            })
    })
}
/**
 * 获取订单详情
 */
function getOrderById(id) {
    return new Promise((resolve, reject) => {
        let condition = '';
        condition = sqlWhereStr(condition, {
            [`${ORDERS}.userId`]: `${USER}.userId`,
            [`${ORDERS}.speedId`]: `${SPEED}.speedId`,
            [`${ORDERS}.orderId`]: id
        });
        query(`select ${ORDERS}.*,${SPEED}.*,${USER}.userName,${USER}.userUrl,${USER}.userSex,${USER}.userId,${USER}.beginMoney from ${SPEED},${USER},${ORDERS} ${condition}`, {})
            .then((res) => {
                resolve(res[0])
            })
            .catch((err) => {
                reject(err)
            })
    })
}
exports.isAdminLogin = isAdminLogin;
exports.getUserCount = getUserCount;
exports.getUserList = getUserList;
exports.GetUsersById = GetUsersById;
exports.DeleteUserById = DeleteUserById;
exports.getAdminCount = getAdminCount;
exports.GetAdminById = GetAdminById;
exports.UpdateAdminById = UpdateAdminById;
exports.DeleteAdminById = DeleteAdminById;
exports.addAdmin = addAdmin;
exports.GetAdminList = GetAdminList;
exports.uploadSwiperImg = uploadSwiperImg;
exports.updataSwiperImg = updataSwiperImg;
exports.getSwiperList = getSwiperList;
exports.deleteSwiperById = deleteSwiperById;
exports.updataSwiperWz = updataSwiperWz;
exports.getSwiperIdByIndex = getSwiperIdByIndex;
exports.getSpeedCount = getSpeedCount;
exports.getSpeedList = getSpeedList;
exports.getSpeedById = getSpeedById;
exports.addSpeed = addSpeed;
exports.deleteSpeedById = deleteSpeedById;
exports.updataSpeed = updataSpeed;
exports.getOrderCount = getOrderCount;
exports.getUserListWord = getUserListWord;
exports.getOrderList = getOrderList;
exports.DeleteorderById = DeleteorderById;
exports.getOrderById=getOrderById