--create table roles
create table roles(
    id serial primary key,
    role-name varchar(50) not null unique,
    description trxt
);

--insert multiple roles record
insert into roles(role_name, description)
values('Admin','System Administrator'),
('Manager','Logistics Manager'),
('Staff','Operation Staff');

select * from roles;
