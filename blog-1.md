 Any:
When we use variable type any , it means the typescript stop checking the variable type. We can call any method on it, pass it anywhere, typescript won't show me any error.There is one big problem using this type that is the code cpmpile perfectly but crashes at runtime because of wrong data. The error moves compile time to run time. That is why it is called type safety hole.

 Unknown:
unknown in typescript means this value exists but don't know the type of the value. Unknown forces one to prove the type of values before use it. If I don't tell what type of value i want to use here, I can't even pass it to function.So it is more safer choice to handle unpredictable data with unknown.

 Type narrowing:
In typescript, type narrowing is process of moving from a less specific type to a more specific type. Scince typeScript is a stuctural type system, a variable might start with a broad type and narrowing allows the compiler to deduce whice it is based on the logic of code.