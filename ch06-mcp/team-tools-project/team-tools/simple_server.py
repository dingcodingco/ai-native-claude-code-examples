from mcp.server import MCPServer

mcp = MCPServer("calculator")


@mcp.tool()
def calculate(expression: str) -> str:
    """사칙연산 수식을 계산한다. 예: '2 + 3', '10 * 5', '(2 + 3) * 4'."""
    allowed = set("0123456789+-*/(). ")
    if not set(expression) <= allowed:
        return "허용되지 않은 문자가 포함되어 있습니다."
    return str(eval(expression))


if __name__ == "__main__":
    mcp.run()
