/*変数宣言*/

// /*valは上書き可能、再宣言可能*/
// var val1 = "var変数";
// var val1 = "var変数を再宣言"
// console.log(val1);

// /*letは上書き可能、再宣言不可*/
// let val2 = "let変数"
// val2 = "let変数を上書き"
// console.log("val2")

// /*constは上書き不可、再宣言不可*/
// const val3 = "const変数"
// console.log(val3)

//オブジェクトはプロパティの変更が可能
// const val4 = {
//     name: "kou",
//     age: 30
// }
// val4.name = "jack"
// val4.address = "Toyama"
// console.log(val4)

//配列はプロパティの変更が可能
// const val5 = ["dog", "cat"]
// val5[0] = "bird"
// val5.push("monkey")
// console.log(val5)

// /**テンプレート文字列 */
// const name = "kou"
// const age = 30

// //従来の方法
// const message = "私の名前は" + name + "です。年齢は" + age + "です。"
// console.log(message)

// //テンプレート文字列を用いた方法
// const message2 = `私の名前は${name}です。年齢は${age}です。`
// console.log(message2)

/**アロー関数 */

//従来の関数
// function func1(str){
//     return str
// }
// const func1 = function(str){
//     return str
// }
// console.log(func1("func1です。"))

//アロー関数
// const func2 = (str) => {
//     return str
// }
// const func3 = (str) => str

// const func4 = (num1, num2) => {
//     return num1 + num2
// }
// const func5 = (num1, num2) => num1 + num2
// const func6 = (num1, num2) => ({
//     hoge: num1,
//     huga: num2
// })

// console.log(func2("func2です。"))
// console.log(func3("func3です。"))
// console.log(func4(10, 20))
// console.log(func5(10, 20))
// console.log(func6(10, 20))

/**分割代入 */
// const myProfile = {
//     name: "kou",
//     age: 30
// }
// const message = `名前は${myProfile.name}です。年齢は${myProfile.age}です。`
// console.log(message)

// const {name, age} = myProfile
// const message2 = `名前は${name}です。年齢は${age}です。`
// console.log(message2)

// const myProfile = ["kou", 30]
// const message3 = `名前は${myProfile[0]}です。年齢は${myProfile[1]}です。`
// console.log(message3)

// const [name, age] = myProfile
// const message4 = `名前は${name}です。年齢は${age}です。`
// console.log(message4)

// /**デフォルト値 */
// const sayHello = (name = "ゲスト") => console.log(`こんにちは!${name}さん`)
// sayHello("kou")
// sayHello() //ゲストが引数のデフォルトになる

// const myProfile = {
//     age: 30
// }
// const {age, name =  "ゲスト"} = myProfile
// console.log(age)
// console.log(name) //ゲストが引数のデフォルトになる


// /**
//  * オブジェクトの省略技法 
//  * */
// const name = "kou"
// const age = 30
// const myProfile = {
//     name: name,
//     age: age
// }
// console.log(myProfile)

// const myProfile2 = {
//     name,
//     age
// }
// console.log(myProfile2)


// /**
//  * スプレッド構文
//  */
// const arr1 = [1, 2]
// console.log(arr1)
// console.log(...arr1) //配列が展開される

// const sumFunc = (num1, num2) => console.log(num1 + num2)
// sumFunc(arr1[0], arr1[1])
// sumFunc(...arr1)

// const arr2 = [1, 2, 3, 4, 5]
// const [num1, num2, ...arr3] = arr2
// console.log(num1)
// console.log(num2)
// console.log(arr3) //[3, 4, 5]

// const arr4 = [10, 20]
// const arr5 = [30, 40]
// const arr6 = [...arr4]
// console.log(arr6) //arr4をコピー[10, 20]
// const arr7 = [...arr4, ...arr5]
// console.log(arr7) //arr4と5を結合[10, 20, 30, 40]


/**
 * mapやfilterを使った配列の処理
 */
// //従来のfor文
// const nameArr = ["田中", "山田", "松下"]
// // for (let index = 0; index < nameArr.length; index++){
// //     console.log(nameArr[index])
// // }

// //map(引数をとって順番に取り出す)
// nameArr.map((name) => console.log(name))

// //filter(条件指定)
// const numArr = [1, 2, 3, 4, 5]
// const newNumArr = numArr.filter((num) => {
//     return num % 2 == 1
// })
// console.log(newNumArr)

// const newNameArr = nameArr.map((name) => {
//     if (name === "田中"){
//         return name
//     }else{
//         return `${name}さん`
//     }
// })
// console.log(newNameArr)


/**
 * 三項演算子
 */
//ある条件? 条件がtrueの時 : 条件がfalseの時
// const num = 1300;
// const formattedNum = typeof num === "number" ? num.toLocaleString() : "数値を入力してください"
// console.log(formattedNum)

// const checkSum = (num1, num2) => {
//     return num1 + num2 > 100 ? "100を超えています" : "許容範囲内です" 
// }
// console.log(checkSum(40, 50))
// console.log(checkSum(50, 60))


/**
 * プログラム判定(truthy, falthyの判定)
 */
// || は左側がtruthyの時、その時点で返却する
// const num = null
// const fee = num || "金額未設定です"
// console.log(fee) //金額未設定です

// // && は左側がfalsayの時、その時点で返却する
// const num2 = null
// const fee2 = num2 && "何か設定されました"
// console.log(fee2) //null