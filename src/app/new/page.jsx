"use client";
import { FloppyDisk } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,

  TextField,
} from "@heroui/react";
import { useRouter } from "next/navigation";

const NewPostPage = () => {
     const router = useRouter();
    const onSubmit = async(e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newUser = Object.fromEntries(formData.entries());
    console.log(newUser)
    
    const req = await fetch("http://localhost:5000/post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body:JSON.stringify(newUser)
    });
    const res =await req.json()
    if (res.success) {
      alert("Successfully created user");
      router.push("/post");
    }
   
  };

  return (
    <div className="">
      <Form className="max-w-96 mx-auto mt-10" onSubmit={onSubmit}>
        <Fieldset>
          <Fieldset.Legend>Profile Settings</Fieldset.Legend>
          <Description>Update your profile information.</Description>
          <FieldGroup>
            <TextField isRequired name="title" type="text">
              <Label>Title</Label>
              <Input placeholder="title" />
              <FieldError />
            </TextField>
            <TextField isRequired name="author" type="text">
              <Label>Author</Label>
              <Input placeholder="name" />
              <FieldError />
            </TextField>
            <TextField isRequired name="content" type="text">
              <Label>content</Label>
              <Input placeholder="content" />
              <FieldError />
            </TextField>
          </FieldGroup>
          <Fieldset.Actions>
            <Button type="submit">
              <FloppyDisk />
              New Post
            </Button>
            <Button type="reset" variant="secondary">
              Cancel
            </Button>
          </Fieldset.Actions>
        </Fieldset>
      </Form>
    </div>
  );
};

export default NewPostPage;
