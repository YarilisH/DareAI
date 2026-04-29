def remove_dup(arr):
    unique = []
    for x in arr:
        if x not in unique:
            unique.append(x)
    return unique


def run():
    user_input = input("Enter values separated by commas: ")
    arr = [x.strip() for x in user_input.split(",")]
    result = remove_dup(arr)
    print("Unique values:", result)
