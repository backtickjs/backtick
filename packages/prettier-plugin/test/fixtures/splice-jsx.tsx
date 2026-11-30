const items = [1, 2, 3];
return (
  <expr
    children={cs`(() => {
        return ${items}.map(
        item => ${(<text text={cs`item`} />)}
        );
    })()`}
  />
);
