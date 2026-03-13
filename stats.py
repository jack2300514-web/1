"""Simple statistics utility for a list of numbers."""


def mean(numbers):
    if not numbers:
        raise ValueError("Cannot compute mean of empty list")
    return sum(numbers) / len(numbers)


def median(numbers):
    if not numbers:
        raise ValueError("Cannot compute median of empty list")
    sorted_nums = sorted(numbers)
    n = len(sorted_nums)
    mid = n // 2
    if n % 2 == 1:
        return sorted_nums[mid]
    return (sorted_nums[mid - 1] + sorted_nums[mid]) / 2


def mode(numbers):
    if not numbers:
        raise ValueError("Cannot compute mode of empty list")
    counts = {}
    for n in numbers:
        counts[n] = counts.get(n, 0) + 1
    max_count = max(counts.values())
    return sorted(v for v, c in counts.items() if c == max_count)


def summarize(numbers):
    """Return a dict with mean, median, and mode for the given numbers."""
    return {
        "mean": mean(numbers),
        "median": median(numbers),
        "mode": mode(numbers),
    }


if __name__ == "__main__":
    data = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]
    print(summarize(data))
